<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import GradientCard from '#lib/components/GradientCard.svelte';
	import FilterChips from '#lib/components/FilterChips.svelte';
	import { filterCerts, topicsOf, yearsOf } from '#lib/certFilter.ts';

	// Every card shows on the prerendered page; the filters only exist once JavaScript runs.
	const certs = personalInfo.certificationsPage;
	let topic: string | null = $state(null);
	let year: string | null = $state(null);
	const visible = $derived(filterCerts(certs, { topic, year }));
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

<div class="mb-8 space-y-3">
	<FilterChips label="Topic" options={topicsOf(certs)} bind:value={topic} />
	<FilterChips label="Year" options={yearsOf(certs)} bind:value={year} />
	<p class="text-sm text-gray-400" role="status">
		Showing {visible.length} of {certs.length} certificates
	</p>
</div>

<section class="space-y-8">
	{#each visible as cert (cert.pdfUrl)}
		<GradientCard
			classic
			tone={cert.tone}
			badge={{ icon: 'certificate', text: 'CERTIFICATION' }}
			title="📜 {cert.name}"
			subtitle="{cert.issuer} • {cert.date}"
			description={cert.description}
			tags={cert.tags}
			image={{
				src: cert.imageUrl,
				alt: `${cert.name} certificate`,
				width: 1200,
				height: 849,
				href: cert.pdfUrl,
				caption: 'Click to view full certificate',
				reveal: 'hover'
			}}
		/>
	{:else}
		<p class="text-gray-300">
			No certificates match.
			<button
				type="button"
				class="font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-100"
				onclick={() => {
					topic = null;
					year = null;
				}}
			>
				Show all
			</button>
		</p>
	{/each}
</section>
