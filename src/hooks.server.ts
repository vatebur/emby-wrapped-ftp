import type { Handle } from '@sveltejs/kit';
import { building } from '$app/environment';
import { getServerName, getServerStats } from '$lib/server/serverStats';
import { LOCALE_COOKIE, htmlLang, parseLocale, resolveLocale } from '$lib/i18n/locale';

// Warm the community stats and server name so the first visitor doesn't wait for a full scan.
if (!building) {
    getServerName().catch(() => {});
    getServerStats().catch(e => console.error('Server stats warm-up failed:', e));
}

export const handle: Handle = async ({ event, resolve }) => {
    const fromQuery = parseLocale(event.url.searchParams.get('lang'));
    const locale = fromQuery ?? resolveLocale(
        event.cookies.get(LOCALE_COOKIE),
        event.request.headers.get('accept-language')
    );
    event.locals.locale = locale;

    // A ?lang= link carries its language to the recipient; remember it for later pages.
    if (fromQuery && fromQuery !== parseLocale(event.cookies.get(LOCALE_COOKIE))) {
        event.cookies.set(LOCALE_COOKIE, fromQuery, {
            path: '/',
            maxAge: 60 * 60 * 24 * 365,
            sameSite: 'lax'
        });
    }

    return resolve(event, {
        transformPageChunk: ({ html }) =>
            html.replace(/<html lang="[^"]*"/, `<html lang="${htmlLang(locale)}"`)
    });
};
