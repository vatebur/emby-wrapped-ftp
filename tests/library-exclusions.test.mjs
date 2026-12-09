// Run with: npm run build && node --test tests/library-exclusions.test.mjs
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { test } from 'node:test';

const user = { Id: 'b'.repeat(32), Name: 'Sample Viewer' };
const movie = (Id, Name) => ({ Id, Name, Type: 'Movie', ImageTags: { Primary: 'poster' }, CommunityRating: 8 });
const hidden = movie('501', 'Hidden Emby Film');
const shared = movie('502', 'Film Also Watched on Jellyfin');
const allowed = movie('503', 'Included Emby Film');
const deleted = movie('504', 'Film Missing From Emby');
const failed = movie('505', 'Film In Library With Failed Query');
const hiddenRecommendation = movie('506', 'Hidden Recommendation');
const recommendation = movie('507', 'Included Recommendation');
const year = 2026;

function play(item, day) {
    const at = `${year}-01-${day} 12:00:00`;
    return [at, at, item.Id, item.Type, item.Name, '120'];
}

async function startWrapped(t, cwd, backend, libraryIds) {
    const handler = new URL('../build/handler.js', import.meta.url).href;
    const child = spawn(process.execPath, ['--input-type=module', '-e', `
        import { createServer } from 'node:http';
        import { handler } from ${JSON.stringify(handler)};
        const server = createServer(handler);
        server.listen(0, '127.0.0.1', () => console.log('READY ' + server.address().port));
    `], {
        cwd,
        env: {
            NODE_ENV: 'test', EMBY_URL: backend, EMBY_API_KEY: 'test', EMBY_EXCLUDED_LIBRARY_IDS: libraryIds,
            JELLYFIN_URL: `${backend}/jellyfin`, JELLYFIN_API_KEY: 'test', TZ: 'UTC'
        },
        stdio: ['ignore', 'pipe', 'pipe']
    });
    let warnings = '';
    child.stderr.on('data', chunk => { warnings += chunk; });
    const exited = once(child, 'close');
    t.after(async () => {
        child.kill();
        await exited;
    });
    const lines = createInterface({ input: child.stdout });
    for await (const line of lines) {
        if (line.startsWith('READY ')) return { url: `http://127.0.0.1:${line.slice(6)}`, warnings: () => warnings };
    }
    assert.fail(`Wrapped server did not start: ${warnings}`);
}

async function fetchReport(url, path) {
    const response = await fetch(url + path, { signal: AbortSignal.timeout(10_000) });
    assert.equal(response.status, 200);
    return response;
}

test('Emby exclusions apply before merging Jellyfin and also filter recommendations', { timeout: 30_000 }, async t => {
    const cwd = await mkdtemp(join(tmpdir(), 'wrapped-exclusions-'));
    t.after(async () => rm(cwd, { force: true, recursive: true }));
    const scanned = [];
    let libraryCalls = 0;
    const backend = createServer((req, res) => {
        const { pathname, searchParams } = new URL(req.url, 'http://localhost');
        const id = searchParams.get('ParentId');
        const offset = Number(searchParams.get('StartIndex'));
        const send = (payload, status = 200) => {
            res.writeHead(status, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(payload));
        };
        const page = (Items, TotalRecordCount = Items.length) => send({ Items, TotalRecordCount });

        if (pathname === '/System/Info/Public') return send({ Id: 'test', ServerName: 'Test Server' });
        if (pathname === '/Users' || pathname === '/jellyfin/Users') return send([user]);
        if (pathname === '/user_usage_stats/submit_custom_query') {
            return send({ results: [hidden, shared, allowed, deleted, failed].map((item, index) => play(item, `0${index + 1}`)) });
        }
        if (pathname === '/jellyfin/user_usage_stats/submit_custom_query') {
            return send({ results: [play({ ...shared, Id: 'jf-502' }, '12')] });
        }
        if (pathname === '/jellyfin/Items') return page([{ ...shared, Id: 'jf-502', ProviderIds: { Tmdb: '123' } }]);
        if (pathname === '/Items' && searchParams.has('AnyProviderIdEquals')) return page([shared]);
        if (pathname === '/Library/VirtualFolders/Query') {
            libraryCalls++;
            return offset ? page([{ ItemId: '22' }], 2) : page([{ Id: '11' }], 2);
        }
        if (pathname === '/Items' && id) {
            scanned.push([id, offset, searchParams.get('Recursive')]);
            if (id === '11') return offset ? page([shared, hiddenRecommendation], 3) : page([hidden], 3);
            if (id === '22') return offset ? send({}, 503) : page([failed], 2);
        }
        if (pathname === `/Users/${user.Id}/Items`) {
            const ids = searchParams.get('Ids')?.split(',');
            return ids ? page([hidden, shared, allowed, failed].filter(item => ids.includes(item.Id)))
                : page([hiddenRecommendation, recommendation]);
        }
        return send({}, 404);
    });
    backend.listen(0, '127.0.0.1');
    await once(backend, 'listening');
    t.after(() => new Promise(resolve => backend.close(resolve)));
    const backendUrl = `http://127.0.0.1:${backend.address().port}`;

    const plainApp = await startWrapped(t, cwd, backendUrl, '');
    const plainStats = await (await fetchReport(plainApp.url, '/api/server-stats')).json();
    assert.equal(plainStats.totalMovies, 6);
    const plainPage = await (await fetchReport(plainApp.url, `/${user.Id}`)).text();
    assert.match(plainPage, /Hidden Emby Film/);
    assert.equal(libraryCalls, 0);

    // Reuse the disk cache location to exercise invalidation when the setting changes.
    const app = await startWrapped(t, cwd, backendUrl, '11,22,99');
    const stats = await (await fetchReport(app.url, '/api/server-stats')).json();
    assert.equal(stats.totalMovies, 4);
    assert.equal(stats.topMovies.find(item => item.id === shared.Id).count, 1);
    assert.deepEqual(new Set(stats.topMovies.map(item => item.id)), new Set(['502', '503', '504', '505']));
    assert.deepEqual(scanned, [['11', 0, 'true'], ['11', 1, 'true'], ['22', 0, 'true'], ['22', 1, 'true']]);
    assert.match(app.warnings(), /unknown Emby library ID "99"/);
    assert.match(app.warnings(), /cannot index Emby library "22"/);

    const personal = await (await fetchReport(app.url, `/${user.Id}`)).text();
    assert.match(personal, /Film Also Watched on Jellyfin/);
    assert.match(personal, /Film Missing From Emby/);
    assert.match(personal, /Included Recommendation/);
    assert.doesNotMatch(personal, /Hidden Emby Film|Hidden Recommendation/);
});
