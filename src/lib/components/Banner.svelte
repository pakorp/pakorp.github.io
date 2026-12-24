<script lang="ts">
	// A home-page banner: a GradientCard, plus live ArgoCD badges and a one-line summary when the data has `liveStatus`.
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import type { Banner } from '#lib/data/data.ts';
	import GradientCard from '#lib/components/GradientCard.svelte';
	import { tones } from '#lib/components/styles.ts';
	import { badgeSrc, isOk, parseBadge, type BadgeStatus } from '#lib/badge.ts';

	let { banner, circles }: { banner: Banner; circles?: 1 | 2 } = $props();
	const live = $derived(banner.liveStatus);
	const t = $derived(tones[banner.tone]);

	// Each app's badge is fetched once: the SVG is shown as an image and its text (health, sync)
	// feeds the summary line. Nothing is shown until at least one badge has loaded, and the whole
	// block (heading included) stays hidden otherwise: a badge that can't load (cluster down, or a
	// browser blocking it, e.g. Chrome's Local Network Access at home) never shows as broken,
	// empty or alt text. Badges are fetched after hydration, so the prerendered page has none.
	let badges: Record<string, { src: string; status: BadgeStatus }> = $state({});
	const shown = $derived(live ? live.apps.filter((app) => badges[app]) : []);
	const okCount = $derived(shown.filter((app) => isOk(badges[app].status)).length);

	async function load(app: string, base: string, signal: AbortSignal) {
		try {
			const res = await fetch(`${base}?name=${encodeURIComponent(app)}&showAppName=true`, {
				signal,
				referrerPolicy: 'no-referrer'
			});
			// Only an SVG is a badge: an HTML error page from a proxy in front of the cluster is not.
			if (!res.ok || !res.headers.get('content-type')?.includes('svg')) return;
			const svg = await res.text();
			const status = parseBadge(svg);
			if (status) badges[app] = { src: badgeSrc(svg), status };
		} catch {
			// network error, CORS or timeout: this app's badge just isn't shown
		}
	}

	onMount(() => {
		if (!live) return;
		const ctrl = new AbortController();
		const timer = setTimeout(() => ctrl.abort(), 8000);
		void Promise.all(live.apps.map((app) => load(app, live.badgeBase, ctrl.signal))).finally(() =>
			clearTimeout(timer)
		);
		return () => {
			clearTimeout(timer);
			ctrl.abort();
		};
	});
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
				<div class={{ hidden: shown.length === 0 }}>
					<p class="mb-2 text-xs font-bold tracking-wide uppercase {t.hint}">
						{live.heading}
						<span class="font-semibold normal-case" data-testid="live-summary">
							· {okCount} of {shown.length} apps healthy and synced
						</span>
					</p>
					<div class="flex flex-wrap gap-2">
						{#each shown as app (app)}
							<img
								src={badges[app].src}
								alt="{app}: {badges[app].status.health}{badges[app].status.sync
									? `, ${badges[app].status.sync}`
									: ''}"
								width="131"
								height="40"
								class="h-10 w-auto"
							/>
						{/each}
					</div>
				</div>
				<div class="flex flex-wrap gap-x-6 gap-y-2 pt-3">
					<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL from data.ts -->
					<a
						href={live.dashboard.url}
						target="_blank"
						rel="noopener noreferrer"
						class="text-sm font-semibold text-white underline underline-offset-4 {t.linkHover}"
					>
						{live.dashboard.text} &rarr;
					</a>
					<!-- eslint-enable svelte/no-navigation-without-resolve -->
					<a
						href={resolve(live.more.route)}
						class="text-sm font-semibold text-white underline underline-offset-4 {t.linkHover}"
					>
						{live.more.text} &rarr;
					</a>
				</div>
			</div>
		{/if}
	</GradientCard>
</section>
