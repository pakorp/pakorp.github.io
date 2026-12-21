<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	const homelab = personalInfo.homelabProject;
	const live = homelab.liveStatus;
	import { onMount } from 'svelte';
	import Icon from '#lib/components/icons/Icon.svelte';
	import SectionHeading from '#lib/components/SectionHeading.svelte';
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

<section class="mb-20">
	<SectionHeading index="01" title="Featured project" />
	<article
		class="grid overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 lg:grid-cols-5"
	>
		<div class="p-6 sm:p-8 lg:col-span-3">
			<p class="font-mono text-xs tracking-wider text-cyan-400 uppercase">{homelab.subtitle}</p>
			<h3 class="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
				{homelab.title}
			</h3>
			<p class="mt-4 leading-relaxed text-zinc-400">{homelab.description}</p>

			<ul class="mt-6 flex flex-wrap gap-2">
				{#each homelab.tags as tag (tag)}
					<li
						class="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-300 ring-1 ring-white/10"
					>
						{tag}
					</li>
				{/each}
			</ul>

			{#if live}
				<div class="mt-8 border-t border-white/5 pt-6">
					<div class={{ hidden: !anyLoaded }}>
						<p class="mb-3 font-mono text-xs tracking-wider text-zinc-500 uppercase">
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
										class={['h-8 w-auto', { hidden: !loaded[app] }]}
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
						class="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
					>
						{live.dashboard.text}
						<Icon name="arrow" class="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
					</a>
				</div>
			{/if}
		</div>

		<a
			href={homelab.image.src}
			target="_blank"
			rel="noopener"
			class="group flex flex-col justify-center gap-3 border-t border-white/10 bg-zinc-950/50 p-6 lg:col-span-2 lg:border-t-0 lg:border-l"
		>
			<img
				src={homelab.image.src}
				alt={homelab.image.alt}
				width={homelab.image.width}
				height={homelab.image.height}
				loading="lazy"
				class="w-full rounded-lg bg-white p-2 opacity-90 ring-1 ring-white/10 transition group-hover:opacity-100"
			/>
			<span class="text-center font-mono text-xs text-zinc-500 group-hover:text-zinc-300">
				Network diagram · open full size ↗
			</span>
		</a>
	</article>
</section>
