<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Icon from '#lib/components/icons/Icon.svelte';
</script>

<section class="space-y-8">
	{#each personalInfo.projectsPage as project, i (project.name)}
		<article
			class="grid overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 lg:grid-cols-5"
		>
			<div class="flex flex-col p-6 sm:p-8 lg:col-span-3">
				<p class="font-mono text-xs text-cyan-400">{String(i + 1).padStart(2, '0')}</p>
				<h2 class="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
					{project.name}
				</h2>
				<p class="mt-4 leading-relaxed text-zinc-400">{project.description}</p>

				<ul class="mt-6 flex flex-wrap gap-2">
					{#each project.tags as tag (tag)}
						<li
							class="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-300 ring-1 ring-white/10"
						>
							{tag}
						</li>
					{/each}
				</ul>

				<div class="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-8">
					{#if project.context}
						<span
							class="rounded-md bg-amber-300/10 px-2.5 py-1.5 font-mono text-xs text-amber-300 ring-1 ring-amber-300/20"
						>
							{project.context}
						</span>
					{/if}
					{#if project.liveUrl}
						<a
							href={project.liveUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
						>
							View live <Icon name="arrow" />
						</a>
					{/if}
					{#if project.githubUrl}
						<a
							href={project.githubUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 ring-1 ring-white/10 transition-colors hover:bg-white/10"
						>
							<Icon name="github" /> Source
						</a>
					{/if}
				</div>
			</div>

			{#if project.imageUrl}
				<a
					href={project.imageUrl}
					target="_blank"
					rel="noopener"
					class="group flex flex-col justify-center gap-3 border-t border-white/10 bg-zinc-950/50 p-6 lg:col-span-2 lg:border-t-0 lg:border-l"
				>
					<img
						src={project.imageUrl}
						alt="{project.name} preview"
						loading="lazy"
						class="mx-auto max-h-72 w-full rounded-lg object-contain opacity-90 transition group-hover:opacity-100"
					/>
					<span class="text-center font-mono text-xs text-zinc-500 group-hover:text-zinc-300">
						Open full size ↗
					</span>
				</a>
			{:else if project.features}
				<div
					class="border-t border-white/10 bg-zinc-950/50 p-6 sm:p-8 lg:col-span-2 lg:border-t-0 lg:border-l"
				>
					<p class="font-mono text-xs tracking-wider text-zinc-500 uppercase">What it does</p>
					<ul class="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
						{#each project.features as feature (feature)}
							<li class="flex gap-3">
								<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400/70"></span>{feature}
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</article>
	{/each}
</section>
