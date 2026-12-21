<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Icon from '#lib/components/icons/Icon.svelte';
</script>

<section class="lg:col-span-2">
	<h2 class="mb-6 flex items-center gap-3 text-3xl font-bold text-white">
		<span class="h-10 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		Education
	</h2>
	<div class="space-y-6">
		{#each personalInfo.education as edu, i (i)}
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
							<Icon name="star" />
							{edu.distinction}
						</div>
					{/if}
					<h3 class="text-xl font-bold text-gray-900">{edu.degree}</h3>
					<p class="mt-1 text-base font-medium text-gray-700">{edu.institution} • {edu.location}</p>
					<p class="mt-1 text-sm font-medium text-gray-600">{edu.period}</p>
					<ul class="mt-4 space-y-2">
						{#each edu.details as detail, i (i)}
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
