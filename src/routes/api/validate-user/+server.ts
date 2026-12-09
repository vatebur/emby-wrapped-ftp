import { json } from '@sveltejs/kit';
import { emby } from '$lib/server/emby';
import { copyFor } from '$lib/i18n/copy';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, locals }) => {
    const copy = copyFor(locals.locale);
    const username = url.searchParams.get('username');

    if (!username) {
        return json({ valid: false, error: copy.common.usernameRequired }, { status: 400 });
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
                error: copy.common.userNotFound
            });
        }
    } catch (error) {
        console.error('Error validating user:', error);
        return json({
            valid: false,
            error: copy.common.connectFailed
        }, { status: 500 });
    }
};
