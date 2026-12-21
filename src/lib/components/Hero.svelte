<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Icon from '#lib/components/icons/Icon.svelte';

	const { name, title, subtitle, email, github, linkedin, location } = personalInfo.basic;
	const current = personalInfo.experience[0];
	// "IT Services Change & Release Specialist (Digital Services)" → without the parenthesis.
	const role = current.title.replace(/\s*\(.*\)$/, '');
</script>

<section class="pt-4 pb-20 sm:pt-12">
	<p
		class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-400"
	>
		<span class="relative flex h-2 w-2">
			<span
				class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none"
			></span>
			<span class="relative h-2 w-2 rounded-full bg-emerald-400"></span>
		</span>
		{role} · {current.company}
	</p>

	<h1 class="mt-6 text-5xl font-semibold tracking-tight text-zinc-50 sm:text-7xl">{name}</h1>
	<p class="mt-4 text-xl text-zinc-300 sm:text-2xl">
		{title} <span class="text-zinc-600">/</span>
		<span class="text-cyan-300">{subtitle}</span>
	</p>
	<p class="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
		{personalInfo.summary}
	</p>

	<div class="mt-8 flex flex-wrap items-center gap-3">
		<a
			href="mailto:{email}"
			class="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
		>
			<Icon name="mail" /> Get in touch
		</a>
		<a
			href="https://{github}"
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 ring-1 ring-white/10 transition-colors hover:bg-white/10"
		>
			<Icon name="github" /> GitHub
		</a>
		<a
			href="https://{linkedin}"
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 ring-1 ring-white/10 transition-colors hover:bg-white/10"
		>
			<Icon name="linkedin" /> LinkedIn
		</a>
		<span class="inline-flex items-center gap-1.5 px-1 text-sm text-zinc-500">
			<Icon name="pin" class="h-4 w-4" />
			{location}
		</span>
	</div>

	<dl
		class="mt-14 grid gap-px overflow-hidden rounded-xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4"
	>
		{#each personalInfo.highlights as h (h.label)}
			<!-- Label after the value visually, but first for screen readers (dt before dd). -->
			<div class="flex flex-col-reverse bg-zinc-950 p-5">
				<dt class="mt-1 text-sm text-zinc-500">{h.label}</dt>
				<dd class="font-mono text-2xl font-semibold text-zinc-100">{h.value}</dd>
			</div>
		{/each}
	</dl>
</section>
