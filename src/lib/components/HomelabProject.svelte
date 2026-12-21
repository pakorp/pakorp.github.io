<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	const homelab = personalInfo.homelabProject;
	const live = homelab.liveStatus;
	import { onMount } from 'svelte';
	// Badges are shown only once they have loaded, and the whole block (heading included) only
	// when at least one has: a badge that can't load (cluster down, or a browser blocking it,
	// e.g. Chrome's Local Network Access at home) never shows as broken, empty or alt text.
	// They are created after hydration so no load event is missed on the prerendered page.
	let mounted = $state(false);
	let loaded: Record<string, boolean> = $state({});
	let failed: Record<string, boolean> = $state({});
	const anyLoaded = $derived(Object.values(loaded).some(Boolean));
	onMount(() => (mounted = true));
</script>

<section class="mb-16">
	<div
		class="bg-gradient-to-r {homelab.theme.gradient} rounded-2xl border-4 p-8 shadow-2xl {homelab
			.theme.borderColor} relative overflow-hidden"
	>
		<div class="absolute bottom-0 left-0 -mb-32 -ml-32 h-64 w-64 rounded-full bg-white/10"></div>
		<div class="absolute top-0 right-0 -mt-24 -mr-24 h-48 w-48 rounded-full bg-white/5"></div>

		<div class="relative flex flex-col items-center gap-8 lg:flex-row">
			<div class="flex-1">
				<div
					class="inline-flex items-center gap-2 {homelab.theme
						.badgeBackground} mb-4 rounded-full px-4 py-2 backdrop-blur-sm"
				>
					<svg
						class="h-6 w-6 {homelab.theme.badgeTextColor}"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d={homelab.badge.icon}
						/>
					</svg>
					<span class="{homelab.theme.badgeTextColor} text-sm font-bold">{homelab.badge.text}</span>
				</div>

				<h2 class="text-4xl font-bold {homelab.theme.textColors.title} mb-3">{homelab.title}</h2>
				<p class="text-xl {homelab.theme.textColors.subtitle} mb-2 font-medium">
					{homelab.subtitle}
				</p>
				<p class="{homelab.theme.textColors.description} mb-4">{homelab.description}</p>

				<div class="flex flex-wrap gap-2">
					{#each homelab.tags as tag, i (i)}
						<span
							class="px-3 py-1 {homelab.theme
								.tagBackground} rounded-full text-xs font-bold text-white backdrop-blur-sm"
						>
							{tag}
						</span>
					{/each}
				</div>

				{#if live}
					<div class="mt-6">
						<div class={{ hidden: !anyLoaded }}>
							<p
								class="text-xs font-bold tracking-wide uppercase {homelab.theme.textColors
									.clickHint} mb-2"
							>
								{live.heading}
							</p>
							<div class="flex flex-wrap gap-2">
								{#each live.apps as app (app)}
									{#if mounted && !failed[app]}
										<img
											src="{live.badgeBase}?name={encodeURIComponent(app)}&showAppName=true"
											alt="{app}: ArgoCD sync and health status"
											width="131"
											height="40"
											referrerpolicy="no-referrer"
											class={['h-10 w-auto', { hidden: !loaded[app] }]}
											onload={() => (loaded[app] = true)}
											onerror={() => (failed[app] = true)}
										/>
									{/if}
								{/each}
							</div>
						</div>
						<a
							href={live.dashboard.url}
							target="_blank"
							rel="noopener noreferrer"
							class="mt-3 inline-block text-sm font-semibold text-white underline underline-offset-4 hover:text-cyan-100"
						>
							{live.dashboard.text} &rarr;
						</a>
					</div>
				{/if}
			</div>

			<div class="flex-shrink-0 lg:w-96">
				<a
					href={homelab.image.src}
					target="_blank"
					rel="noopener"
					class="group relative block cursor-zoom-in"
				>
					<img
						src={homelab.image.src}
						alt={homelab.image.alt}
						width={homelab.image.width}
						height={homelab.image.height}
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
				<p class="text-center text-xs {homelab.theme.textColors.clickHint} mt-2">
					Click to enlarge
				</p>
			</div>
		</div>
	</div>
</section>
