<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import CertificationsList from '#lib/components/CertificationsList.svelte';
</script>

<Seo
	title="Certifications | {personalInfo.basic.name}"
	description="Certificates and diplomas of {personalInfo.basic
		.name}: kood/Jõhvi Go, JavaScript and DevOps modules."
/>

<PageHeader
	eyebrow="~/certifications"
	title="Certifications"
	intro="Certificates and diplomas. Open any of them for the full PDF."
/>
<CertificationsList />
