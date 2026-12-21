<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import ProjectsList from '#lib/components/ProjectsList.svelte';
</script>

<Seo
	title="Projects | {personalInfo.basic.name}"
	description="Projects by {personalInfo.basic
		.name}: a GitOps-managed K3s homelab, this portfolio and more."
/>

<div class="mb-12">
	<h1 class="mb-4 flex items-center gap-4 text-5xl font-bold text-white">
		<span class="h-16 w-2 rounded-full bg-gradient-to-b from-purple-500 to-pink-500"></span>
		Projects
	</h1>
	<p class="ml-6 text-xl text-gray-400">Building solutions, one commit at a time</p>
</div>

<ProjectsList />
