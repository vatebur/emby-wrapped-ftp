<script lang="ts">
	import AnimatedNumber from "$lib/components/ui/AnimatedNumber.svelte";
	import Scene from "$lib/components/ui/Scene.svelte";
	import PosterTapes from "$lib/components/ui/PosterTapes.svelte";
	import CinemaScreen from "$lib/components/ui/CinemaScreen.svelte";
	import { posterUrl } from "$lib/utils/images";
	import { formatDuration, formatNumber, hoursOrMinutes } from "$lib/utils/format";
	import type { UserStats } from "$lib/server/stats";

	export let stats: UserStats;

	$: watched = hoursOrMinutes(stats.totalMinutes);
	$: span = formatDuration(stats.totalMinutes);
	// The whole year's distinct posters (older caches lack the pool: fall back to the top lists).
	$: posters = (stats.posters?.length ? stats.posters.map((u) => posterUrl({ imageUrl: u })) : [...stats.topShows, ...stats.topMovies].map(posterUrl)).filter(Boolean);
	$: counts = [
		{ value: stats.moviesWatched, label: "部电影" },
		{ value: stats.episodesWatched, label: "集剧集" },
		{ value: stats.uniqueShows, label: "部剧集" },
	];
	/** Backdrops for the screen, chosen by the story so none is another card's background. */
	export let screen: string[] = [];
</script>

<Scene id="total-time-card" title="你的年度观影时长" bg="var(--vermilion)" ink="var(--carbon-rgb)" accent="var(--carbon)">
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
			+ {formatNumber(Math.round(stats.liveTvMinutes / 60))} 小时电视直播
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
