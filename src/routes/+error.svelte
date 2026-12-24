<script lang="ts">
	// Shown for any error SvelteKit raises. On this static site that is in practice an unknown URL:
	// nginx and GitHub Pages serve the 404.html shell with a 404 status and this page renders in it.
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { personalInfo } from '#lib/data/data.ts';

	const notFound = $derived(page.status === 404);
	const heading = $derived(notFound ? 'Page not found' : 'Something went wrong');
	const text = $derived(
		notFound
			? 'There is nothing at this address. It may have moved, or the link is mistyped.'
			: 'The page could not be shown. Reloading usually fixes it.'
	);
</script>

<svelte:head>
	<title>{page.status} {heading} | {personalInfo.basic.name}</title>
	<!-- an error page has no business in a search index -->
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mb-12">
	<p class="mb-2 font-mono text-sm font-bold tracking-widest text-cyan-300">
		ERROR {page.status}
	</p>
	<h1 class="mb-4 flex items-center gap-4 text-5xl font-bold text-white">
		<span class="h-16 w-2 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		{heading}
	</h1>
	<p class="ml-6 max-w-xl text-xl text-gray-400">{text}</p>
</div>

<nav class="ml-6 flex flex-wrap gap-3" aria-label="Where to go next">
	<a
		href={resolve('/')}
		class="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-2.5 font-semibold text-white shadow-lg transition hover:brightness-110"
	>
		Back to the home page
	</a>
	<a
		href={resolve('/projects')}
		class="rounded-lg border-2 border-cyan-300/60 px-5 py-2.5 font-semibold text-cyan-200 transition hover:bg-white/10"
	>
		Projects
	</a>
	<a
		href={resolve('/certs')}
		class="rounded-lg border-2 border-cyan-300/60 px-5 py-2.5 font-semibold text-cyan-200 transition hover:bg-white/10"
	>
		Certifications
	</a>
</nav>
