<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Seo from '#lib/components/Seo.svelte';
	import { tones } from '#lib/components/styles.ts';

	const { intro, pipeline, panels } = personalInfo.howItsRun;
</script>

<Seo
	title="How this site is run | {personalInfo.basic.name}"
	description="How {personalInfo.basic
		.name}'s portfolio is delivered: checks on every change, signed squash merges, pinned dependencies and a GitOps rollout to a homelab cluster."
/>

<div class="mb-12">
	<h1 class="mb-4 flex items-center gap-4 text-5xl font-bold text-white">
		<span class="h-16 w-2 rounded-full bg-gradient-to-b from-cyan-500 to-teal-500"></span>
		How this site is run
	</h1>
	<p class="ml-6 text-xl text-gray-400">From a commit to a running pod</p>
</div>

<p class="mb-12 max-w-3xl text-lg leading-relaxed text-gray-300">{intro}</p>

<section aria-labelledby="pipeline" class="mb-16">
	<h2 id="pipeline" class="mb-6 text-2xl font-bold text-white">The path of a change</h2>
	<ol class="grid gap-4 md:grid-cols-5">
		{#each pipeline as step, i (i)}
			<li class="rounded-xl border border-white/15 bg-white/5 p-5">
				<span
					class="mb-3 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 text-sm font-bold text-white"
					aria-hidden="true"
				>
					{i + 1}
				</span>
				<h3 class="mb-2 font-bold text-white">{step.title}</h3>
				<p class="text-sm leading-relaxed text-gray-300">{step.detail}</p>
			</li>
		{/each}
	</ol>
</section>

<section class="grid gap-8 lg:grid-cols-2">
	{#each panels as panel, i (i)}
		{@const t = panel.tone ? tones[panel.tone] : null}
		<div
			class="relative overflow-hidden rounded-2xl border-4 p-8 shadow-2xl {t
				? `${t.gradient} ${t.border}`
				: 'border-amber-300/70 bg-white/5'} {i === panels.length - 1 ? 'lg:col-span-2' : ''}"
		>
			<h2 class="mb-4 text-3xl font-bold text-white">{panel.title}</h2>
			{#if panel.note}
				<p class="mb-5 max-w-3xl {t ? t.description : 'text-gray-300'}">{panel.note}</p>
			{/if}
			<ul class="space-y-3">
				{#each panel.items as item, j (j)}
					<li class="flex gap-3 {t ? t.description : 'text-gray-300'}">
						<span
							class="mt-2 h-2 w-2 flex-shrink-0 rounded-full {t ? 'bg-white/70' : 'bg-amber-300'}"
							aria-hidden="true"
						></span>
						<span>
							{#if item.href}
								<!-- eslint-disable svelte/no-navigation-without-resolve -- external URL from data.ts -->
								<a
									href={item.href}
									target="_blank"
									rel="noopener noreferrer"
									class="font-semibold underline underline-offset-4 {t
										? `text-white ${t.linkHover}`
										: 'text-amber-200 hover:text-amber-100'}"
								>
									{item.text}
								</a>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
							{:else}
								<span class="font-semibold text-white">{item.text}</span>
							{/if}
							{#if item.detail}
								<span class="block text-sm {t ? t.hint : 'text-gray-400'}">{item.detail}</span>
							{/if}
						</span>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</section>
