<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
</script>

<section class="mb-16">
	<div
		class="rounded-2xl border border-white/20 bg-gradient-to-r from-blue-200 to-cyan-200 p-8 shadow-2xl backdrop-blur-sm"
	>
		<h2 class="mb-6 flex items-center gap-3 text-3xl font-bold text-gray-900">
			<span class="h-10 w-1.5 rounded-full bg-gradient-to-b from-blue-600 to-indigo-600"></span>
			About Me
		</h2>
		<p class="text-lg leading-relaxed text-gray-700">{personalInfo.summary}</p>
	</div>
</section>
