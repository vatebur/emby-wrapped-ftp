<script lang="ts">
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { copyFor, locale, DEFAULT_LOCALE, LOCALE_COOKIE, type Locale } from '$lib/i18n';

	let busy = false;
	$: copy = copyFor($locale);

	async function choose(next: Locale) {
		if (next === $locale || busy) return;
		busy = true;

		document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;

		// Keep the URL shareable in the chosen language; drop the default language's param.
		const url = new URL($page.url);
		if (next === DEFAULT_LOCALE) url.searchParams.delete('lang');
		else url.searchParams.set('lang', next);

		try {
			await goto(`${url.pathname}${url.search}${url.hash}`, { invalidateAll: true, noScroll: true });
		} finally {
			busy = false;
		}
	}
</script>

<div class="language-toggle" role="group" aria-label={copy.common.switchLanguage}>
	<button
		type="button"
		lang="en"
		class:active={$locale === 'en'}
		aria-pressed={$locale === 'en'}
		aria-label={copy.common.switchToEnglish}
		disabled={busy}
		on:click|stopPropagation={() => choose('en')}
	>
		EN
	</button>
	<span class="divider" aria-hidden="true">/</span>
	<button
		type="button"
		lang="zh-CN"
		class:active={$locale === 'zh'}
		aria-pressed={$locale === 'zh'}
		aria-label={copy.common.switchToChinese}
		disabled={busy}
		on:click|stopPropagation={() => choose('zh')}
	>
		中文
	</button>
</div>

<style>
	.language-toggle {
		position: fixed;
		right: max(1.25rem, env(safe-area-inset-right));
		bottom: max(4.75rem, calc(env(safe-area-inset-bottom) + 4.5rem));
		z-index: 1002;
		display: flex;
		align-items: center;
		gap: 1px;
		padding: 2px;
		background: #0c0b0f;
		border: 1.5px solid rgba(243, 236, 224, 0.25);
		border-radius: 999px;
		box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.8);
	}

	button {
		min-width: 2.1rem;
		height: 1.9rem;
		padding: 0 0.55rem;
		border: none;
		border-radius: 999px;
		background: transparent;
		color: rgba(243, 236, 224, 0.55);
		font-family: 'Big Shoulders Text', system-ui, sans-serif;
		font-size: 0.82rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		line-height: 1;
		cursor: pointer;
		transition: background 0.2s ease, color 0.2s ease;
	}

	button:hover:not(:disabled) {
		color: #f3ece0;
	}

	button.active {
		background: #f3ece0;
		color: #0c0b0f;
	}

	button:disabled {
		cursor: wait;
	}

	.divider {
		color: rgba(243, 236, 224, 0.3);
		font-size: 0.8rem;
		line-height: 1;
	}

	@media (min-width: 768px) {
		.language-toggle {
			right: 1.5rem;
			bottom: 4.5rem;
		}
	}
</style>
