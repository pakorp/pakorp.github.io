<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import CertificationsList from '#lib/components/CertificationsList.svelte';
</script>

<Seo
	title="Certifications | {personalInfo.basic.name}"
	description="Certificates and diplomas of {personalInfo.basic
		.name}: kood/Jõhvi Go, JavaScript and DevOps modules."
/>

<div class="mb-12">
	<h1 class="mb-4 flex items-center gap-4 text-5xl font-bold text-white">
		<span class="h-16 w-2 rounded-full bg-gradient-to-b from-blue-500 to-indigo-500"></span>
		Certifications
	</h1>
	<p class="ml-6 text-xl text-gray-400">Learning never stops</p>
</div>

<CertificationsList />
