<script lang="ts">
	import "../app.css";
	import { WRAPPED_YEAR } from "$lib/config";
	import { page } from "$app/stores";
	import { browser } from "$app/environment";
	import AudioPlayer from "$lib/components/ui/AudioPlayer.svelte";
	import LanguageToggle from "$lib/components/ui/LanguageToggle.svelte";
	import { copyFor, htmlLang, locale } from "$lib/i18n";
	import { activeStoryCard } from "$lib/stores/storyCard";
	import { formatNumber } from "$lib/utils/format";

	export let data;

	$: copy = copyFor($locale);
	$: serverName = $page.data.serverName || "Emby";
	$: publicUrl = ($page.data.publicUrl || data.publicUrl || "").replace(/\/$/, "");
	$: userStats = $page.data.stats;
	$: userProfile = $page.data.profile;

	$: ogTitle = userStats
		? copy.meta.userTitle(userStats.username, userStats.year, serverName)
		: copy.meta.landingTitle(WRAPPED_YEAR, serverName);
	$: ogDescription = userStats
		? (() => {
			const hrs = formatNumber(Math.round(userStats.totalMinutes / 60), $locale);
			const plays = formatNumber(userStats.totalPlays, $locale);
			const top = userStats.topShows?.[0]?.name || userStats.topMovies?.[0]?.name;
			const trait = userProfile?.personality?.name;
			const parts = [copy.meta.watchedSentence(userStats.username, hrs, plays, userStats.year)];
			if (top) parts.push(copy.meta.topLabel(top));
			if (trait) parts.push(copy.meta.traitLabel(trait));
			return `${parts.join(" · ")}${copy.meta.sentenceEnd}`;
		})()
		: copy.meta.landingDescription(serverName, WRAPPED_YEAR);
	$: ogImage = userStats
		? `${publicUrl}/api/og/${encodeURIComponent(userStats.userId)}`
		: `${publicUrl}/api/og`;
	// Chinese share links carry ?lang=zh so recipients and previews keep the language.
	$: langQuery = $locale === "zh" ? "?lang=zh" : "";
	$: ogUrl = userStats
		? `${publicUrl}/${encodeURIComponent(userStats.userId)}${langQuery}`
		: `${publicUrl}/${langQuery}`;

	// The SSR response carries the right lang; SPA language switches update it here.
	$: if (browser) document.documentElement.lang = htmlLang($locale);

	// Greet the viewer with the switch on the home page and the opening card of a
	// personal report only; it steps aside once the story starts advancing.
	$: isStoryRoute = $page.route.id === "/" || $page.route.id === "/[userId]";
	$: showLanguageToggle = $page.status < 400 && isStoryRoute && $activeStoryCard === 0;
</script>

<svelte:head>
	<title>{ogTitle}</title>
	<meta name="description" content={ogDescription} />
	<meta property="og:title" content={ogTitle} />
	<meta property="og:description" content={ogDescription} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={ogUrl} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={ogTitle} />
	<meta name="twitter:description" content={ogDescription} />
	<meta name="twitter:image" content={ogImage} />
	{#if data.analyticsScript}
		{@html data.analyticsScript}
	{/if}
</svelte:head>

<div class="app">
	<AudioPlayer />
	{#if showLanguageToggle}
		<LanguageToggle />
	{/if}
	<slot />
</div>

<style>
	.app {
		min-height: 100vh;
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}
</style>
