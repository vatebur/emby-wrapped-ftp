<script lang="ts">
	import AnimatedNumber from "$lib/components/ui/AnimatedNumber.svelte";
	import Scene from "$lib/components/ui/Scene.svelte";
	import PosterTapes from "$lib/components/ui/PosterTapes.svelte";
	import CinemaScreen from "$lib/components/ui/CinemaScreen.svelte";
	import { posterUrl } from "$lib/utils/images";
	import { formatDuration, formatNumber, hoursOrMinutes } from "$lib/utils/format";
	import { copyFor, locale } from "$lib/i18n";
	import type { UserStats } from "$lib/server/stats";

	export let stats: UserStats;

	$: copy = copyFor($locale);
	$: watched = hoursOrMinutes(stats.totalMinutes, $locale);
	$: span = formatDuration(stats.totalMinutes, $locale);
	// The whole year's distinct posters (older caches lack the pool: fall back to the top lists).
	$: posters = (stats.posters?.length ? stats.posters.map((u) => posterUrl({ imageUrl: u })) : [...stats.topShows, ...stats.topMovies].map(posterUrl)).filter(Boolean);
	$: counts = [
		{ value: stats.moviesWatched, label: copy.common.moviesLabel(stats.moviesWatched) },
		{ value: stats.episodesWatched, label: copy.common.episodesLabel(stats.episodesWatched) },
		{ value: stats.uniqueShows, label: copy.common.showsLabel(stats.uniqueShows) },
	];
	/** Backdrops for the screen, chosen by the story so none is another card's background. */
	export let screen: string[] = [];
</script>

<Scene id="total-time-card" title={copy.cards.totalTime.title} bg="var(--vermilion)" ink="var(--carbon-rgb)" accent="var(--carbon)">
	<!-- A cinema screen running the year's titles; film strips if there's too little wide art. -->
	<svelte:fragment slot="backdrop">
		{#if screen.length >= 2}
			<CinemaScreen images={screen} />
		{:else}
			<PosterTapes {posters} />
		{/if}
	</svelte:fragment>

	<div class="figure">
		<strong class="number font-headline">
			<span class="mask"><span style="--d:200ms"><AnimatedNumber value={watched.value} duration={1400} /></span></span>
		</strong>
		<span class="unit font-sub fx-up" style="--d:500ms">{watched.unit}</span>
	</div>

	{#if span.days > 0}
		<p class="span label fx-fade" style="--d:700ms">
			= {span.formatted}
		</p>
	{/if}

	<div class="counts">
		{#each counts as count, i}
			<div class="fx-up" style="--d:{1000 + i * 100}ms">
				<strong class="font-headline"><AnimatedNumber value={count.value} duration={1400} /></strong>
				<span class="label">{count.label}</span>
			</div>
		{/each}
	</div>

	{#if stats.liveTvMinutes >= 60}
		<p class="live label fx-fade" style="--d:1400ms">
			{copy.cards.totalTime.liveTv(formatNumber(Math.round(stats.liveTvMinutes / 60), $locale))}
		</p>
	{/if}
</Scene>

<style>
	.figure {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	.number {
		font-size: var(--t-hero);
		line-height: 0.8;
	}

	.number :global(.animated-number) { font-family: inherit; }

	.unit { font-size: clamp(2.2rem, 10vw, 3.6rem); }

	.span { color: var(--muted); margin: -0.3rem 0 0; }

	/* html2canvas draws the baseline-aligned hero number lower than the browser does. */
	:global(.snapshot-mode) .span { margin-top: 2rem; }





	.counts {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
		padding-top: 1rem;
		border-top: 1.5px solid var(--line);
	}

	.counts div { display: flex; flex-direction: column; gap: 0.3rem; }

	.counts strong { font-size: clamp(2.2rem, 10vw, 3.2rem); line-height: 0.85; }

	.counts .label { color: var(--muted); }

	.live { margin: 0; }

</style>
