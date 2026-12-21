<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
</script>

<section class="mb-16">
	<h2 class="mb-8 flex items-center gap-3 text-3xl font-bold text-white">
		<span class="h-10 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		Professional Experience
	</h2>
	<div class="space-y-6">
		{#each personalInfo.experience as job (job.title)}
			<div class="relative border-l-2 border-blue-400/50 pb-6 pl-10 last:border-l-0 last:pb-0">
				<div
					class="absolute top-0 left-0 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-slate-900 bg-blue-500 shadow-lg shadow-blue-500/50"
				></div>
				<div
					class="relative overflow-hidden rounded-xl border border-blue-200/30 bg-gradient-to-br from-blue-50/90 to-indigo-50/90 p-7 shadow-xl backdrop-blur-sm transition-all hover:shadow-2xl hover:shadow-blue-500/10"
				>
					{#if job.logo}
						<div class="absolute inset-0 z-0">
							<img src={job.logo} alt="" loading="lazy" class="h-full w-full object-contain" />
							<!-- White overlay to make text readable -->
							<div class="absolute inset-0 bg-white/80"></div>
						</div>
					{/if}

					<!-- Content with relative positioning to appear above background -->
					<div class="relative z-10">
						<div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
							<div>
								<h3 class="text-xl font-bold text-gray-900">{job.title}</h3>
								<p class="mt-1 text-base font-medium text-gray-600">
									{job.company} • {job.location}
								</p>
							</div>
							<span
								class="rounded-full bg-white/60 px-3 py-1 text-sm font-medium whitespace-nowrap text-gray-700"
							>
								{job.period}
							</span>
						</div>
						<ul class="mt-4 space-y-2.5">
							{#each job.achievements as achievement (achievement)}
								<li class="flex gap-3 text-sm leading-relaxed text-gray-700">
									<span class="mt-1.5 text-xs font-bold text-blue-500">▸</span>
									<span>{achievement}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>
