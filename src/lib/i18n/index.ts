import { derived } from 'svelte/store';
import { page } from '$app/stores';
import { DEFAULT_LOCALE, parseLocale, type Locale } from './locale';

export * from './locale';
export * from './copy';

/**
 * The active locale, read from the data the root layout load puts on every page.
 * Components can use `$locale` and re-render when the toggle invalidates the loads.
 */
export const locale = derived(page, ($page): Locale => {
	const value = ($page.data as { locale?: string | null } | null)?.locale;
	return parseLocale(value) ?? DEFAULT_LOCALE;
});
