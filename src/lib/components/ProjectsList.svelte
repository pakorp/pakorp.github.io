<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';

	import { getColor } from '#lib/theme.ts';
</script>

<section class="space-y-8">
	{#each personalInfo.projectsPage as project (project.name)}
		<div
			class="relative overflow-hidden rounded-2xl border-4 p-8 shadow-2xl"
			style="background: linear-gradient(to right, {getColor(
				project.theme.gradientFrom
			)}, {getColor(project.theme.gradientVia)}, {getColor(
				project.theme.gradientTo
			)}); border-color: {getColor(project.theme.borderColor)};"
		>
			<!-- Decorative circles -->
			<div class="absolute bottom-0 left-0 -mb-32 -ml-32 h-64 w-64 rounded-full bg-white/10"></div>
			<div class="absolute top-0 right-0 -mt-24 -mr-24 h-48 w-48 rounded-full bg-white/5"></div>

			<div class="relative flex flex-col items-center gap-8 lg:flex-row">
				<div class="flex-1">
					<div
						class="mb-4 inline-flex items-center gap-2 rounded-full bg-white/30 px-4 py-2 backdrop-blur-sm"
					>
						<svg
							class="h-6 w-6"
							fill="currentColor"
							viewBox="0 0 20 20"
							style="color: {getColor(project.theme.badgeTextColor)}"
						>
							<path
								fill-rule="evenodd"
								d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z"
								clip-rule="evenodd"
							/>
						</svg>
						<span class="text-sm font-bold" style="color: {getColor(project.theme.badgeTextColor)}">
							PROJECT
						</span>
					</div>

					<h2 class="mb-3 text-4xl font-bold text-white">🚀 {project.name}</h2>
					<p class="mb-4" style="color: {getColor(project.theme.textSecondaryColor)}">
						{project.description}
					</p>

					<div class="mb-4 flex flex-wrap gap-2">
						{#each project.tags as tag (tag)}
							<span
								class="rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm"
							>
								{tag}
							</span>
						{/each}
					</div>

					<!-- Project Links -->
					<div class="mt-4 flex flex-wrap items-center gap-3">
						{#if project.context}
							<span
								class="rounded-lg border border-white/40 bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm"
							>
								🔒 {project.context}
							</span>
						{/if}
						{#if project.liveUrl}
							<a
								href={project.liveUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/20 px-4 py-2 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30"
							>
								<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
									/>
								</svg>
								View Live
							</a>
						{/if}
						{#if project.githubUrl}
							<a
								href={project.githubUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/20 px-4 py-2 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30"
							>
								<svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
									<path
										d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
									/>
								</svg>
								GitHub
							</a>
						{/if}
					</div>
				</div>

				<div class="w-full flex-shrink-0 lg:w-96">
					{#if project.imageUrl}
						<a
							href={project.imageUrl}
							target="_blank"
							rel="noopener"
							class="group relative block cursor-zoom-in"
						>
							<img
								src={project.imageUrl}
								alt="{project.name} preview"
								loading="lazy"
								class="w-full rounded-xl border-4 border-white/50 bg-white/10 p-4 shadow-2xl transition-transform group-hover:scale-105"
							/>
							<div
								class="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-black/0 opacity-75 transition-all group-hover:bg-black/20"
							>
								<svg
									class="h-16 w-16 text-white opacity-75 transition-opacity group-hover:opacity-100"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
									/>
								</svg>
							</div>
						</a>
						<p
							class="mt-2 text-center text-xs"
							style="color: {getColor(project.theme.accentColor)}"
						>
							Click to enlarge
						</p>
					{:else if project.features}
						<div
							class="rounded-xl border-4 border-white/50 bg-white/15 p-6 shadow-2xl backdrop-blur-sm"
						>
							<p class="mb-4 text-sm font-bold tracking-wide text-white uppercase">What it does</p>
							<ul class="space-y-3">
								{#each project.features as feature (feature)}
									<li class="flex gap-3 text-sm leading-relaxed text-white">
										<span class="mt-0.5 font-bold">✓</span>
										<span>{feature}</span>
									</li>
								{/each}
							</ul>
						</div>
					{/if}
				</div>
			</div>
		</div>
	{/each}
</section>
