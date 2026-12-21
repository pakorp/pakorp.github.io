<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import { resolve } from '$app/paths';
	import Icon from '#lib/components/icons/Icon.svelte';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
</script>

<section>
	<SectionHeading index="05" title="Languages" />
	<ul class="divide-y divide-white/5 rounded-xl border border-white/10 bg-zinc-900/40">
		{#each personalInfo.languages as language (language.lang)}
			<li class="flex items-baseline justify-between px-5 py-3">
				<span class="text-sm text-zinc-200">{language.lang}</span>
				<span class="font-mono text-xs text-zinc-500">{language.level}</span>
			</li>
		{/each}
	</ul>

	<h2 class="mt-10 mb-4 text-lg font-semibold tracking-tight text-zinc-100">Certifications</h2>
	<ul class="space-y-2 text-sm text-zinc-400">
		{#each personalInfo.certifications as cert (cert)}
			<li class="flex gap-3">
				<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400"></span>{cert}
			</li>
		{/each}
	</ul>
	<a
		href={resolve('/certs')}
		class="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
	>
		All certificates
		<Icon name="arrow" class="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
	</a>
</section>
