<script lang="ts">
	import { page } from "$app/stores";
	import { base } from "$app/paths";
	import { WRAPPED_TITLE } from "$lib/config";
</script>

<svelte:head>
	<title>{$page.status} · {WRAPPED_TITLE}</title>
</svelte:head>

<main class="error-page">
	<h1>{$page.status === 404 ? "找不到该页面或用户" : "暂时无法加载页面"}</h1>
	<a href="{base}/">返回首页</a>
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
