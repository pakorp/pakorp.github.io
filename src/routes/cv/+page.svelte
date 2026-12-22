<script lang="ts">
	// The CV, drawn from the same data as the rest of the site. `npm run build` prints this page to
	// the PDF that the "Download CV" buttons link to (scripts/make-cv.mjs), so what you see in the
	// browser's print preview is what the PDF is. On screen it sits on a white sheet inside the site.
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';

	const { basic, summary, highlights, coreCompetencies, experience, technicalSkills, education } =
		personalInfo;
	const { certifications, languages } = personalInfo;
	const h2 =
		'mb-2 border-b border-gray-300 pb-1 text-sm font-bold tracking-widest uppercase text-gray-700';
	const link = 'underline decoration-gray-400 underline-offset-2';
</script>

<Seo
	title="CV | {basic.name}"
	description="Curriculum vitae of {basic.name}: {basic.title}, {basic.subtitle}."
/>

<article
	class="mx-auto max-w-[210mm] rounded-lg bg-white p-8 text-[15px] leading-snug text-gray-900 shadow-2xl sm:p-12 print:max-w-none print:rounded-none print:p-0 print:text-[10.5pt] print:shadow-none"
>
	<div class="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 print:mb-3">
		<div>
			<h1 class="text-4xl font-bold tracking-tight print:text-[24pt]">{basic.name}</h1>
			<p class="mt-1 text-lg text-gray-700">{basic.title} · {basic.subtitle}</p>
		</div>
		<!-- eslint-disable svelte/no-navigation-without-resolve -- the CV PDF is a static file, not a route -->
		<a
			href={basic.cvUrl}
			download
			class="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-bold text-white hover:bg-gray-700 print:hidden"
		>
			<Icon name="download" /> Download PDF
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	</div>

	<!-- eslint-disable svelte/no-navigation-without-resolve -- external and mailto links from data.ts -->
	<p class="mb-5 flex flex-wrap gap-x-4 gap-y-1 text-gray-800 print:mb-3">
		<a href="mailto:{basic.email}" class={link}>{basic.email}</a>
		<span>{basic.location}</span>
		<a href="https://{basic.github}" class={link}>{basic.github}</a>
		<a href="https://{basic.linkedin}" class={link}>{basic.linkedin.replace(/\/$/, '')}</a>
	</p>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->

	<section class="mb-5 print:mb-3">
		<h2 class={h2}>Profile</h2>
		<p>{summary}</p>
		<ul class="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
			{#each highlights as h, i (i)}
				<li><strong>{h.value}</strong> {h.label}</li>
			{/each}
		</ul>
	</section>

	<section class="mb-5 print:mb-3">
		<h2 class={h2}>Experience</h2>
		<div class="space-y-3">
			{#each experience as job, i (i)}
				<div class="break-inside-avoid">
					<div class="flex flex-wrap justify-between gap-x-4">
						<h3 class="font-bold">{job.title}, {job.company}</h3>
						<p class="text-gray-700">{job.period}</p>
					</div>
					<ul class="mt-1 list-disc space-y-0.5 pl-5">
						{#each job.achievements as a, j (j)}
							<li>{a}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<section class="mb-5 print:mb-3">
		<h2 class={h2}>Education</h2>
		<div class="space-y-2">
			{#each education as e, i (i)}
				<div class="break-inside-avoid">
					<div class="flex flex-wrap justify-between gap-x-4">
						<h3 class="font-bold">{e.degree}, {e.institution}</h3>
						<p class="text-gray-700">{e.period}</p>
					</div>
					{#if e.distinction}<p>{e.distinction}</p>{/if}
					<p class="text-gray-800">{e.details.join('. ')}</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="mb-5 break-inside-avoid print:mb-3">
		<h2 class={h2}>Skills</h2>
		<dl class="space-y-0.5">
			{#each coreCompetencies as group, i (i)}
				<div>
					<dt class="inline font-bold">{group.title}:</dt>
					<dd class="inline">{group.skills.map((s) => s.name).join(', ')}</dd>
				</div>
			{/each}
			{#each Object.entries(technicalSkills) as [name, group] (name)}
				<div>
					<dt class="inline font-bold">{name}:</dt>
					<dd class="inline">{group.skills.map((s) => s.name).join(', ')}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<div class="grid gap-x-8 sm:grid-cols-2">
		<section class="break-inside-avoid">
			<h2 class={h2}>Certifications</h2>
			<ul class="list-disc space-y-0.5 pl-5">
				{#each certifications as c, i (i)}
					<li>{c}</li>
				{/each}
			</ul>
		</section>
		<section class="break-inside-avoid">
			<h2 class={h2}>Languages</h2>
			<ul class="list-disc space-y-0.5 pl-5">
				{#each languages as l, i (i)}
					<li>{l.lang}: {l.level}</li>
				{/each}
			</ul>
		</section>
	</div>
</article>
