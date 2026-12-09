<script lang="ts">
	import { page } from "$app/stores";
	import { WRAPPED_YEAR } from "$lib/config";
	import { copyFor, locale } from "$lib/i18n";

	$: copy = copyFor($locale);
</script>

<svelte:head>
	<title>{$page.status} · {copy.common.yearWrapped(WRAPPED_YEAR)}</title>
</svelte:head>

<main class="error-page">
	<h1>{$page.status === 404 ? copy.error.notFound : copy.error.loadFailed}</h1>
	<a href="/">{copy.error.home}</a>
</main>

<style>
	.error-page {
		margin: auto;
		padding: 1.5rem;
		text-align: center;
	}

	a {
		text-decoration: underline;
	}
</style>
