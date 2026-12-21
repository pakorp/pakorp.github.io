<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Icon from '#lib/components/icons/Icon.svelte';
</script>

<section class="grid gap-6 sm:grid-cols-2">
	{#each personalInfo.certificationsPage as cert (cert.name)}
		<article
			class="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/50 transition-colors hover:border-white/20"
		>
			<a
				href={cert.pdfUrl}
				target="_blank"
				rel="noopener"
				class="block border-b border-white/10 bg-zinc-950/50 p-4"
				aria-label="{cert.name}: open the full certificate (PDF)"
			>
				<img
					src={cert.imageUrl}
					alt="{cert.name} certificate"
					width="1200"
					height="849"
					loading="lazy"
					class="w-full rounded-md opacity-90 transition group-hover:opacity-100"
				/>
			</a>
			<div class="flex flex-1 flex-col p-6">
				<p class="font-mono text-xs text-zinc-500">{cert.issuer} · {cert.date}</p>
				<h2 class="mt-2 text-xl font-semibold tracking-tight text-zinc-50">{cert.name}</h2>
				<p class="mt-2 text-sm leading-relaxed text-zinc-400">{cert.description}</p>
				<ul class="mt-4 flex flex-wrap gap-1.5">
					{#each cert.tags as tag (tag)}
						<li class="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-400">{tag}</li>
					{/each}
				</ul>
				<a
					href={cert.pdfUrl}
					target="_blank"
					rel="noopener"
					class="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-cyan-300 hover:text-cyan-200"
				>
					View PDF <Icon name="arrow" class="h-4 w-4" />
				</a>
			</div>
		</article>
	{/each}
</section>
