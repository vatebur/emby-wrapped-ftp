import { json } from '@sveltejs/kit';
import { emby } from '$lib/server/emby';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url }) => {
    const username = url.searchParams.get('username');

    if (!username) {
        return json({ valid: false, error: '请输入用户名' }, { status: 400 });
    }

    try {
        const user = await emby.findUserByName(username.trim());

        if (user) {
            return json({
                valid: true,
                userId: user.Id,
                username: user.Name
            });
        } else {
            return json({
                valid: false,
                error: '此服务器上没有找到该用户'
            });
        }
    } catch (error) {
        console.error('Error validating user:', error);
        return json({
            valid: false,
            error: '无法连接到 Emby 服务器'
        }, { status: 500 });
    }
};
