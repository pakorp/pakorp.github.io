<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/state';
	export const prerender = true;
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<!-- The same build is served on vilde.dev and GitHub Pages; vilde.dev is the canonical copy. -->
	<link rel="canonical" href={`https://vilde.dev${page.url.pathname}`} />
	
</svelte:head>

{@render children?.()}
