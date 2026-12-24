<script lang="ts">
	import '@fontsource-variable/inter';
	import '@fontsource-variable/jetbrains-mono';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import Header from '#lib/components/Header.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { personalInfo } from '#lib/data/data.ts';
	import { OG_IMAGE, SITE_URL } from '#lib/site.ts';

	let { children } = $props();
	// The same build is served on vilde.dev and GitHub Pages; vilde.dev is the canonical copy.
	const canonical = $derived(`${SITE_URL}${page.url.pathname}`);
	const image = `${SITE_URL}${OG_IMAGE.path}`;
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={personalInfo.basic.name} />
	<meta property="og:url" content={canonical} />
	<!-- Link previews (LinkedIn, Slack, Discord, iMessage) need an absolute image URL. -->
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content={String(OG_IMAGE.width)} />
	<meta property="og:image:height" content={String(OG_IMAGE.height)} />
	<meta property="og:image:alt" content="{personalInfo.basic.name}, {personalInfo.basic.title}" />
	<meta name="theme-color" content="#0f172a" />
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-zinc-900 to-slate-900">
	<!-- Dotted background pattern -->
	<div class="pointer-events-none fixed inset-0 opacity-10 print:hidden">
		<div
			class="absolute inset-0"
			style="background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0); background-size: 40px 40px;"
		></div>
	</div>

	<div class="relative">
		<Header />
		<main class="mx-auto max-w-6xl px-6 py-12 sm:py-16 print:max-w-none print:p-0">
			{@render children?.()}
		</main>
		<Footer />
	</div>
</div>
