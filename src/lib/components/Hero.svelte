<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Icon from '#lib/components/icons/Icon.svelte';

	const { name, title, subtitle, email, github, linkedin, location, cvUrl } = personalInfo.basic;
	const current = personalInfo.experience[0];
	// "IT Services Change & Release Specialist (Digital Services)" → without the parenthesis.
	const role = current.title.replace(/\s*\(.*\)$/, '');
	// One colour per highlight tile, in the site's card palette.
	const tiles = [
		'from-blue-600 to-cyan-500 border-cyan-300',
		'from-amber-500 to-yellow-500 border-amber-300',
		'from-teal-600 to-green-600 border-teal-300',
		'from-purple-600 to-pink-500 border-pink-300'
	];
</script>

<section class="pt-2 pb-16 sm:pt-6">
	<p
		class="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-1 text-xs font-semibold text-cyan-100"
	>
		<span class="relative flex h-2 w-2">
			<span
				class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none"
			></span>
			<span class="relative h-2 w-2 rounded-full bg-emerald-400"></span>
		</span>
		{role} · {current.company}
	</p>

	<h1
		class="mt-6 bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text pb-2 text-5xl font-bold tracking-tight text-transparent sm:text-7xl"
	>
		{name}
	</h1>
	<p class="mt-2 text-2xl font-light text-white sm:text-3xl">{title}</p>
	<p class="mt-1 text-lg text-cyan-300">{subtitle}</p>
	<p class="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100/80">{personalInfo.summary}</p>

	<div class="mt-8 flex flex-wrap items-center gap-3">
		<a
			href="mailto:{email}"
			class="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-3 text-sm font-bold text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
		>
			<Icon name="mail" /> Get in touch
		</a>
		<!-- eslint-disable svelte/no-navigation-without-resolve -- the CV PDF is a static file, not a route -->
		<a
			href={cvUrl}
			download
			class="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-bold text-white shadow-xl transition-all hover:scale-105 hover:bg-emerald-600"
		>
			<Icon name="download" /> Download CV
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
		<a
			href="https://{github}"
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-black shadow-xl transition-all hover:scale-105 hover:bg-gray-100"
		>
			<Icon name="github" /> GitHub
		</a>
		<a
			href="https://{linkedin}"
			target="_blank"
			rel="noopener noreferrer"
			class="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-bold text-white shadow-xl transition-all hover:scale-105 hover:bg-blue-600"
		>
			<Icon name="linkedin" /> LinkedIn
		</a>
		<span
			class="inline-flex items-center gap-1.5 rounded-full bg-blue-100/15 px-4 py-2 text-sm font-medium text-blue-100"
		>
			<Icon name="pin" class="h-4 w-4" />
			{location}
		</span>
	</div>

	<dl class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each personalInfo.highlights as h, i (i)}
			<!-- Label after the value visually, but first for screen readers (dt before dd). -->
			<div
				class="flex flex-col-reverse rounded-xl border-2 bg-gradient-to-br p-5 shadow-xl {tiles[
					i % tiles.length
				]}"
			>
				<dt class="mt-1 text-sm font-medium text-white/90">{h.label}</dt>
				<dd class="text-3xl font-bold text-white drop-shadow-sm">{h.value}</dd>
			</div>
		{/each}
	</dl>
</section>
