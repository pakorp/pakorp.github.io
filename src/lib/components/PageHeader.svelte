<script lang="ts">
	// Title block for subpages: a monospace path-style eyebrow, the page's <h1> and a short line.
	let { eyebrow, title, intro }: { eyebrow: string; title: string; intro: string } = $props();
</script>

<div class="pt-4 pb-14 sm:pt-10">
	<p class="font-mono text-xs text-cyan-400">{eyebrow}</p>
	<h1 class="mt-3 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-6xl">{title}</h1>
	<p class="mt-4 max-w-2xl text-lg text-zinc-400">{intro}</p>
</div>
