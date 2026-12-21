<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
</script>

<section>
	<h2 class="mb-6 flex items-center gap-3 text-3xl font-bold text-white">
		<span class="h-10 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		Languages
	</h2>
	<div
		class="rounded-xl border-2 border-purple-200/40 bg-gradient-to-br from-purple-50/95 to-pink-50/95 p-6 shadow-xl"
	>
		<ul class="space-y-4">
			{#each personalInfo.languages as language (language.lang)}
				<li
					class="flex items-center justify-between rounded-lg bg-white/60 p-3 transition-colors hover:bg-white/80"
				>
					<div class="flex items-center gap-3">
						<span class="text-3xl">{language.flag}</span>
						<div>
							<p class="font-bold text-gray-900">{language.lang}</p>
							<p class="text-xs font-medium text-gray-600">{language.level}</p>
						</div>
					</div>
				</li>
			{/each}
		</ul>
	</div>
	<!-- Certifications -->
	<h2 class="mt-8 mb-4 flex items-center gap-3 text-2xl font-bold text-white">
		<span class="h-8 w-1.5 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		Certifications
	</h2>
	<div
		class="rounded-xl border-2 border-green-200/40 bg-gradient-to-br from-green-50/95 to-emerald-50/95 p-5 shadow-xl"
	>
		<ul class="space-y-3">
			{#each personalInfo.certifications as cert (cert)}
				<li
					class="flex items-start gap-3 rounded-lg bg-white/50 p-2 text-sm text-gray-700 transition-colors hover:bg-white/70"
				>
					<svg
						class="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2.5"
							d="M5 13l4 4L19 7"
						/>
					</svg>
					<span class="font-medium">{cert}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>
