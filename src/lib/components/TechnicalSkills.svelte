<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import { chips, tints } from '#lib/components/styles.ts';
</script>

<section class="mb-16">
	<h2 class="mb-8 flex items-center gap-3 text-3xl font-bold text-white">
		<span class="h-10 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		Technical Competencies & Skills
	</h2>

	<div class="grid gap-8 lg:grid-cols-2">
		<!-- Left Column: Core Competencies -->
		<div>
			<h3 class="mb-6 text-2xl font-bold text-white">Core Competencies</h3>
			<div class="flex flex-col gap-6">
				{#each personalInfo.coreCompetencies as competency, i (i)}
					<div
						class="rounded-2xl border border-white/30 bg-gradient-to-r from-blue-200 to-cyan-100 p-6 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-blue-500/20"
					>
						<div class="mb-4 flex items-start gap-3">
							<div class="text-4xl">{competency.icon}</div>
							<div>
								<h4 class="text-xl font-bold text-gray-900">{competency.title}</h4>
							</div>
						</div>
						<div class="flex flex-wrap gap-2">
							{#each competency.skills as skill, i (i)}
								<span
									class="px-3 py-1.5 {chips[
										skill.color
									]} rounded-lg text-xs font-bold shadow-lg transition-transform hover:scale-105"
								>
									{skill.name}
								</span>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Right Column: Technical Skills -->
		<div>
			<h3 class="mb-6 text-2xl font-bold text-white">Technical Skills</h3>
			<div class="flex flex-col gap-6">
				{#each Object.entries(personalInfo.technicalSkills) as [category, data] (category)}
					<div class="rounded-xl border-2 p-6 shadow-xl {tints[data.tint]}">
						<h4 class="mb-4 text-sm font-bold tracking-wide text-gray-900 uppercase">{category}</h4>
						<div class="flex flex-wrap gap-2">
							{#each data.skills as skill, i (i)}
								<span
									class="px-3 py-1.5 {chips[
										skill.color
									]} rounded-lg text-xs font-bold shadow-md transition-transform hover:scale-105"
								>
									{skill.name}
								</span>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
