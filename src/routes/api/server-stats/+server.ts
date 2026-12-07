import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getServerStats } from '$lib/server/serverStats';

export const GET: RequestHandler = async () => {
    try {
        return json(await getServerStats());
    } catch (e) {
        console.error('Error fetching server stats:', e);
        return json({ error: '暂时无法获取全站统计' }, { status: 500 });
    }
};
