<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import ProjectsList from '#lib/components/ProjectsList.svelte';
</script>

<Seo
	title="Projects | {personalInfo.basic.name}"
	description="Projects by {personalInfo.basic
		.name}: a GitOps-managed K3s homelab, this portfolio and more."
/>

<PageHeader
	eyebrow="~/projects"
	title="Projects"
	intro="Building solutions, one commit at a time."
/>
<ProjectsList />
