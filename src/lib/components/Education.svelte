<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
</script>

<section class="lg:col-span-2">
	<SectionHeading index="04" title="Education" />
	<div class="space-y-4">
		{#each personalInfo.education as edu (edu.institution)}
			<article class="rounded-xl border border-white/10 bg-zinc-900/40 p-5">
				<div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
					<h3 class="font-medium text-zinc-100">{edu.degree}</h3>
					<p class="shrink-0 font-mono text-xs text-zinc-500">{edu.period}</p>
				</div>
				<p class="mt-0.5 text-sm text-zinc-400">{edu.institution} · {edu.location}</p>
				{#if edu.distinction}
					<p
						class="mt-3 inline-block rounded-md bg-amber-300/10 px-2 py-1 font-mono text-xs text-amber-300 ring-1 ring-amber-300/20"
					>
						★ {edu.distinction}
					</p>
				{/if}
				<ul class="mt-3 space-y-1.5 text-sm text-zinc-400">
					{#each edu.details as detail (detail)}
						<li class="flex gap-3">
							<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600"></span>{detail}
						</li>
					{/each}
				</ul>
			</article>
		{/each}
	</div>
</section>
