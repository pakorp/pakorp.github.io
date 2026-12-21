<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
	// The current role shows every point; older roles show the first few, the rest behind "more".
	const SHOWN = 3;
</script>

<section class="mb-20">
	<SectionHeading index="03" title="Experience" />
	<ol class="relative ml-5 space-y-12 border-l border-white/10">
		{#each personalInfo.experience as job, i (job.title)}
			{@const shown = i === 0 ? job.achievements : job.achievements.slice(0, SHOWN)}
			{@const rest = i === 0 ? [] : job.achievements.slice(SHOWN)}
			<li class="relative pl-10">
				<span
					class="absolute top-0 -left-5 grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-white ring-4 ring-zinc-950"
				>
					{#if job.logo}
						<img src={job.logo} alt="" loading="lazy" class="h-7 w-7 object-contain" />
					{/if}
				</span>
				<div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
					<h3 class="font-medium text-zinc-100">{job.title}</h3>
					<p class="shrink-0 font-mono text-xs text-zinc-500">{job.period}</p>
				</div>
				<p class="mt-0.5 text-sm text-zinc-400">{job.company} · {job.location}</p>
				<ul class="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
					{#each shown as point (point)}
						<li class="flex gap-3">
							<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400/70"></span>{point}
						</li>
					{/each}
				</ul>
				{#if rest.length}
					<details class="group mt-2 text-sm text-zinc-400">
						<summary
							class="cursor-pointer list-none font-mono text-xs text-cyan-400 group-open:hidden hover:text-cyan-300"
						>
							+ {rest.length} more
						</summary>
						<ul class="space-y-2 leading-relaxed">
							{#each rest as point (point)}
								<li class="flex gap-3">
									<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400/70"></span>{point}
								</li>
							{/each}
						</ul>
					</details>
				{/if}
			</li>
		{/each}
	</ol>
</section>
