<script lang="ts">
	// A home-page banner: a GradientCard, plus live ArgoCD badges when the data has `liveStatus`.
	import { onMount } from 'svelte';
	import type { Banner } from '#lib/data/data.ts';
	import GradientCard from '#lib/components/GradientCard.svelte';
	import { tones } from '#lib/components/styles.ts';

	let { banner, circles }: { banner: Banner; circles?: 1 | 2 } = $props();
	const live = $derived(banner.liveStatus);
	const t = $derived(tones[banner.tone]);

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
	<GradientCard
		tone={banner.tone}
		badge={banner.badge}
		title={banner.title}
		subtitle={banner.subtitle}
		description={banner.description}
		tags={banner.tags}
		{circles}
		image={{
			...banner.image,
			href: banner.image.zoom ? banner.image.src : undefined,
			caption: banner.image.zoom ? 'Click to enlarge' : undefined
		}}
	>
		{#if live}
			<div class="mt-6">
				<div class={{ hidden: !anyLoaded }}>
					<p class="mb-2 text-xs font-bold tracking-wide uppercase {t.hint}">{live.heading}</p>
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
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL from data.ts -->
				<a
					href={live.dashboard.url}
					target="_blank"
					rel="noopener noreferrer"
					class="mt-3 inline-block text-sm font-semibold text-white underline underline-offset-4 {t.linkHover}"
				>
					{live.dashboard.text} &rarr;
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
			</div>
		{/if}
	</GradientCard>
</section>
