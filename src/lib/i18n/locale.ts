/** The two languages Emby Wrapped supports. */
export type Locale = 'en' | 'zh';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_COOKIE = 'wrapped_locale';

/** Accepts `zh`, `zh-CN`, `zh-Hans`, `en`, `en-US`, ...; anything else is unknown. */
export function parseLocale(value: string | null | undefined): Locale | null {
	if (!value) return null;
	const tag = value.trim().toLowerCase();
	if (tag === 'zh' || tag.startsWith('zh-')) return 'zh';
	if (tag === 'en' || tag.startsWith('en-')) return 'en';
	return null;
}

/** Locale for the `<html lang>` attribute and `toLocale*` calls. */
export function htmlLang(locale: Locale): string {
	return locale === 'zh' ? 'zh-CN' : 'en';
}

/** Cookie first, browser language second, English last. */
export function resolveLocale(cookieValue: string | null | undefined, acceptLanguage?: string | null): Locale {
	const fromCookie = parseLocale(cookieValue);
	if (fromCookie) return fromCookie;
	if (acceptLanguage) {
		for (const part of acceptLanguage.split(',')) {
			const tag = part.split(';')[0];
			const parsed = parseLocale(tag);
			if (parsed) return parsed;
		}
	}
	return DEFAULT_LOCALE;
}
