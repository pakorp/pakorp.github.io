<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import GradientCard from '#lib/components/GradientCard.svelte';
	import Icon from '#lib/components/icons/Icon.svelte';

	const button =
		'inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/20 px-4 py-2 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30';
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

<section class="space-y-8">
	{#each personalInfo.projectsPage as project, i (i)}
		<GradientCard
			classic
			tone={project.tone}
			badge={{ icon: 'code', text: 'PROJECT' }}
			title="🚀 {project.name}"
			description={project.description}
			tags={project.tags}
			image={project.imageUrl
				? {
						src: project.imageUrl,
						alt: `${project.name} preview`,
						href: project.imageUrl,
						caption: 'Click to enlarge'
					}
				: undefined}
		>
			<div class="mt-4 flex flex-wrap items-center gap-3">
				{#if project.context}
					<span
						class="rounded-lg border border-white/40 bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm"
					>
						🔒 {project.context}
					</span>
				{/if}
				{#if project.liveUrl}
					<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL from data.ts -->
					<a href={project.liveUrl} target="_blank" rel="noopener noreferrer" class={button}>
						<Icon name="external" /> View Live
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				{/if}
				{#if project.githubUrl}
					<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL from data.ts -->
					<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" class={button}>
						<Icon name="github" /> GitHub
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
				{/if}
			</div>
			{#snippet aside()}
				{#if project.features}
					<div
						class="rounded-xl border-4 border-white/50 bg-white/15 p-6 shadow-2xl backdrop-blur-sm"
					>
						<p class="mb-4 text-sm font-bold tracking-wide text-white uppercase">What it does</p>
						<ul class="space-y-3">
							{#each project.features as feature, i (i)}
								<li class="flex gap-3 text-sm leading-relaxed text-white">
									<span class="mt-0.5 font-bold">✓</span>
									<span>{feature}</span>
								</li>
							{/each}
						</ul>
					</div>
				{/if}
			{/snippet}
		</GradientCard>
	{/each}
</section>
