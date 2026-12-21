<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
</script>

<section class="lg:col-span-2">
	<h2 class="mb-6 flex items-center gap-3 text-3xl font-bold text-white">
		<span class="h-10 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		Education
	</h2>
	<div class="space-y-6">
		{#each personalInfo.education as edu (edu.institution)}
			<div
				class="relative overflow-hidden rounded-xl border-2 border-blue-200/40 p-6 shadow-xl transition-all hover:shadow-2xl {edu.background
					? ''
					: 'bg-gradient-to-br from-blue-50/95 to-indigo-100/95'}"
			>
				{#if edu.background}
					<div class="absolute inset-0 z-0">
						<img src={edu.background} alt="" loading="lazy" class="h-full w-full object-cover" />
						<!-- White overlay to make text readable -->
						<div class="absolute inset-0 bg-white/40"></div>
					</div>
				{/if}
				<!-- Content with relative positioning to appear above background -->
				<div class="relative z-10">
					{#if edu.distinction}
						<div
							class="mb-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 px-3 py-1 text-xs font-bold text-amber-900 shadow-md"
						>
							<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
								<path
									d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
								/>
							</svg>
							{edu.distinction}
						</div>
					{/if}
					<h3 class="text-xl font-bold text-gray-900">{edu.degree}</h3>
					<p class="mt-1 text-base font-medium text-gray-700">{edu.institution} • {edu.location}</p>
					<p class="mt-1 text-sm font-medium text-gray-600">{edu.period}</p>
					<ul class="mt-4 space-y-2">
						{#each edu.details as detail (detail)}
							<li class="flex gap-2 text-sm text-gray-700">
								<span class="mt-0.5 font-bold text-blue-600">•</span>
								<span>{detail}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		{/each}
	</div>
</section>
