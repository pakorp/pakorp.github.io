<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import SectionHeading from '#lib/components/SectionHeading.svelte';

	// Core competencies and technical skills as one set of groups, in a single neutral style.
	const groups = [
		...personalInfo.coreCompetencies.map((c) => ({ title: c.title, skills: c.skills })),
		...Object.entries(personalInfo.technicalSkills).map(([title, d]) => ({
			title,
			skills: d.skills
		}))
	];
</script>

<section class="mb-20">
	<SectionHeading index="02" title="Skills" />
	<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
		{#each groups as group (group.title)}
			<div
				class="rounded-xl border border-white/10 bg-zinc-900/40 p-5 transition-colors hover:border-white/20"
			>
				<h3 class="text-sm font-medium text-zinc-200">{group.title}</h3>
				<ul class="mt-3 flex flex-wrap gap-1.5">
					{#each group.skills as skill (skill.name)}
						<li class="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-400">
							{skill.name}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>
