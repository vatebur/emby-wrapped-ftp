import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getServerStats } from '$lib/server/serverStats';
import { copyFor } from '$lib/i18n/copy';

export const GET: RequestHandler = async ({ locals }) => {
    try {
        return json(await getServerStats());
    } catch (e) {
        console.error('Error fetching server stats:', e);
        return json({ error: copyFor(locals.locale).common.communityUnavailable }, { status: 500 });
    }
};
