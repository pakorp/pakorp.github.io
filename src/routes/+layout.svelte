<script lang="ts">
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { personalInfo } from '#lib/data/data.ts';

	let { children } = $props();
	// The same build is served on vilde.dev and GitHub Pages; vilde.dev is the canonical copy.
	const canonical = $derived(`https://vilde.dev${page.url.pathname}`);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={personalInfo.basic.name} />
	<meta property="og:url" content={canonical} />
	<meta name="theme-color" content="#09090b" />
</svelte:head>

<div class="min-h-screen bg-zinc-950 font-sans text-zinc-300 antialiased">
	<!-- A faint glow behind the top of the page -->
	<div
		class="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.12),transparent_60%)]"
	></div>

	<div class="relative">
		<Header />
		<main class="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
			{@render children?.()}
		</main>
		<Footer />
	</div>
</div>
