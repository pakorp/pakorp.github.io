<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	// Set when the page is prerendered, i.e. the year of the last build.
	const year = new Date().getFullYear();
</script>

<footer
	class="relative mt-20 overflow-hidden bg-gradient-to-r from-amber-200 to-yellow-500 py-12 text-gray-900"
>
	<!-- Decorative elements -->
	<div class="absolute top-0 left-0 -mt-32 -ml-32 h-64 w-64 rounded-full bg-white/20"></div>
	<div class="absolute right-0 bottom-0 -mr-24 -mb-24 h-48 w-48 rounded-full bg-white/10"></div>

	<div class="relative mx-auto max-w-7xl px-6 text-center">
		<div class="mb-4">
			<h3 class="mb-2 text-2xl font-bold text-gray-900">{personalInfo.basic.name}</h3>
			<p class="text-base font-medium text-gray-800">
				DevOps Enthusiast & Full-Stack Web Developer
			</p>
		</div>

		<div class="border-t border-gray-800/20 pt-6">
			<p class="mb-2 text-sm text-gray-800">
				© {year}
				{personalInfo.basic.name} • All Rights Reserved
			</p>
			<p class="text-xs text-gray-700">Built with SvelteKit & Tailwind CSS</p>
		</div>
	</div>
</footer>
