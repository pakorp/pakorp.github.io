<script lang="ts">
	// The coloured card used for the home-page banners, projects and certificates. Content comes
	// in as props; `aside` is shown when there is no image, `children` goes under the tags.
	import type { Snippet } from 'svelte';
	import type { IconName } from '#lib/components/icons/icons.ts';
	import type { Tone } from '#lib/data/data.ts';
	import Icon from '#lib/components/icons/Icon.svelte';
	import { classicTones, tones } from '#lib/components/styles.ts';

	interface CardImage {
		src: string;
		alt: string;
		width?: number;
		height?: number;
		/** Makes the image a link (to the full-size file, or a PDF) with a magnifier on hover. */
		href?: string;
		caption?: string;
		/** `hover`: the magnifier overlay only appears on hover instead of always faintly. */
		reveal?: 'always' | 'hover';
	}

	let {
		tone,
		badge,
		title,
		subtitle,
		description,
		tags,
		image,
		circles = 2,
		classic = false,
		aside,
		children
	}: {
		tone: Tone;
		badge: { icon: IconName; text: string };
		title: string;
		subtitle?: string;
		description: string;
		tags: string[];
		image?: CardImage;
		/** Decorative background circles: one in the top right corner, or two. */
		circles?: 1 | 2;
		/** The older, more muted palette of the projects and certificates pages (see styles.ts). */
		classic?: boolean;
		aside?: Snippet;
		children?: Snippet;
	} = $props();

	const t = $derived(classic && tone !== 'ocean' ? classicTones[tone] : tones[tone]);
	const hover = $derived(image?.reveal === 'hover');
</script>

<div class="relative overflow-hidden rounded-2xl border-4 p-8 shadow-2xl {t.gradient} {t.border}">
	{#if circles === 2}
		<div class="absolute bottom-0 left-0 -mb-32 -ml-32 h-64 w-64 rounded-full bg-white/10"></div>
		<div class="absolute top-0 right-0 -mt-24 -mr-24 h-48 w-48 rounded-full bg-white/5"></div>
	{:else}
		<div class="absolute top-0 right-0 -mt-32 -mr-32 h-64 w-64 rounded-full bg-white/10"></div>
	{/if}

	<div class="relative flex flex-col items-center gap-8 lg:flex-row">
		<div class="flex-1">
			<div
				class="mb-4 inline-flex items-center gap-2 rounded-full bg-white/30 px-4 py-2 backdrop-blur-sm"
			>
				<Icon name={badge.icon} class="h-6 w-6 {t.badge}" />
				<span class="text-sm font-bold {t.badge}">{badge.text}</span>
			</div>

			<h2 class="mb-3 text-4xl font-bold text-white">{title}</h2>
			{#if subtitle}
				<p class="mb-2 text-xl font-medium {t.subtitle}">{subtitle}</p>
			{/if}
			<p class="mb-4 {t.description}">{description}</p>

			<div class="flex flex-wrap gap-2">
				{#each tags as tag, i (i)}
					<span
						class="rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm"
					>
						{tag}
					</span>
				{/each}
			</div>

			{@render children?.()}
		</div>

		<div class="w-full flex-shrink-0 lg:w-96">
			{#if image?.href}
				<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL from data.ts -->
				<a
					href={image.href}
					target="_blank"
					rel="noopener"
					class="group relative block cursor-zoom-in"
				>
					<img
						src={image.src}
						alt={image.alt}
						width={image.width}
						height={image.height}
						loading="lazy"
						class="w-full rounded-xl border-4 border-white/50 bg-white/10 p-4 shadow-2xl transition-transform group-hover:scale-105"
					/>
					<div
						class="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-black/0 transition-all {hover
							? 'opacity-0 group-hover:bg-black/30 group-hover:opacity-100'
							: 'opacity-75 group-hover:bg-black/20'}"
					>
						<Icon
							name="zoom"
							class="h-16 w-16 text-white transition-opacity {hover
								? ''
								: 'opacity-75 group-hover:opacity-100'}"
						/>
					</div>
				</a>
				<!-- eslint-enable svelte/no-navigation-without-resolve -->
				{#if image.caption}
					<p class="mt-2 text-center text-xs {t.hint}">{image.caption}</p>
				{/if}
			{:else if image}
				<img
					src={image.src}
					alt={image.alt}
					width={image.width}
					height={image.height}
					class="w-full rounded-xl border-4 border-white/50 shadow-2xl"
				/>
			{:else}
				{@render aside?.()}
			{/if}
		</div>
	</div>
</div>
