import { createHash } from 'node:crypto';
import { env } from '$env/dynamic/private';
import { emby } from './emby';

export interface EmbyLibraryExclusions {
    itemIds: ReadonlySet<string>;
    revision: string;
}

interface Page<T> {
    Items: T[];
    TotalRecordCount: number;
}

interface Library {
    Id?: string;
    ItemId?: string;
}

const PAGE_SIZE = 500;
const INDEX_TTL_MS = 60 * 60 * 1000;
const RETRY_TTL_MS = 60 * 1000;
const REQUEST_TIMEOUT_MS = 10 * 1000;
const disabled: EmbyLibraryExclusions = { itemIds: new Set(), revision: 'off' };
let cached: { key: string; until: number; result: Promise<EmbyLibraryExclusions> } | undefined;

/** Page through Emby's listings without depending on an Ids/ParentId intersection. */
async function collectIds<T>(endpoint: string, params: Record<string, string>, getId: (item: T) => string | undefined) {
    const ids = new Set<string>();
    let offset = 0;
    while (true) {
        const page = await emby.fetch<Page<T>>(endpoint, {
            ...params,
            StartIndex: String(offset),
            Limit: String(PAGE_SIZE)
        }, AbortSignal.timeout(REQUEST_TIMEOUT_MS));
        if (!Array.isArray(page.Items) || !Number.isSafeInteger(page.TotalRecordCount) || page.TotalRecordCount < 0) {
            throw new Error('Invalid Emby items page');
        }
        for (const item of page.Items) {
            const id = getId(item);
            if (!id || ids.has(id)) throw new Error('Missing or repeated ID in Emby items listing');
            ids.add(id);
        }
        offset += page.Items.length;
        if (offset >= page.TotalRecordCount) return ids;
        if (!page.Items.length) throw new Error('Incomplete Emby items listing');
    }
}

async function buildIndex(configured: string[], key: string) {
    const itemIds = new Set<string>();
    let retry = false;
    const libraryIds = await collectIds<Library>('/Library/VirtualFolders/Query', {}, library => library.Id || library.ItemId)
        .catch(err => {
            console.warn('Wrapped: cannot list Emby libraries; ignoring EMBY_EXCLUDED_LIBRARY_IDS for now.', err);
            retry = true;
            return null;
        });

    if (libraryIds) {
        for (const id of configured) {
            if (!libraryIds.has(id)) {
                console.warn(`Wrapped: unknown Emby library ID ${JSON.stringify(id)}; ignoring it.`);
                continue;
            }
            try {
                const ids = await collectIds<{ Id: string }>('/Items', {
                    ParentId: id,
                    Recursive: 'true',
                    IncludeItemTypes: 'Movie,Series,Episode,Audio',
                    EnableImages: 'false',
                    EnableUserData: 'false'
                }, item => item.Id);
                for (const itemId of ids) itemIds.add(itemId);
            } catch (err) {
                // Ignore this library as a whole; other libraries can still be excluded.
                console.warn(`Wrapped: cannot index Emby library ${JSON.stringify(id)}; ignoring it for now.`, err);
                retry = true;
            }
        }
    }

    const hash = createHash('sha256');
    hash.update(key);
    for (const id of [...itemIds].sort()) hash.update(`\n${id}`);
    return { itemIds, revision: hash.digest('hex'), ttl: retry ? RETRY_TTL_MS : INDEX_TTL_MS };
}

/** Share one index across concurrent reports; no library API calls when the setting is empty. */
export async function getEmbyLibraryExclusions(): Promise<EmbyLibraryExclusions> {
    const configured = [...new Set((env.EMBY_EXCLUDED_LIBRARY_IDS ?? '').split(',').map(id => id.trim()).filter(Boolean))].sort();
    if (!configured.length) return disabled;

    const key = JSON.stringify(configured);
    if (cached?.key === key && Date.now() < cached.until) return cached.result;

    const entry = {
        key,
        until: Infinity,
        result: buildIndex(configured, key).then(({ itemIds, revision, ttl }) => {
            entry.until = Date.now() + ttl;
            return { itemIds, revision };
        }).catch(err => {
            if (cached === entry) cached = undefined;
            throw err;
        })
    };
    cached = entry;
    return entry.result;
}
