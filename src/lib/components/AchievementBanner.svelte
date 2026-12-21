<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	const achievement = personalInfo.koodAchievement;
</script>

<section class="mb-20">
	<article
		class="grid items-center gap-8 rounded-2xl border border-amber-300/15 bg-gradient-to-br from-amber-300/[0.07] via-transparent to-transparent p-6 sm:p-8 lg:grid-cols-5"
	>
		<div class="lg:col-span-3">
			<p class="font-mono text-xs tracking-wider text-amber-300 uppercase">
				{achievement.badge.text}
			</p>
			<h3 class="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
				{achievement.title}
			</h3>
			<p class="mt-1 text-zinc-300">{achievement.subtitle}</p>
			<p class="mt-4 leading-relaxed text-zinc-400">{achievement.description}</p>
			<ul class="mt-6 flex flex-wrap gap-2">
				{#each achievement.tags as tag (tag)}
					<li
						class="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-300 ring-1 ring-white/10"
					>
						{tag}
					</li>
				{/each}
			</ul>
		</div>
		<img
			src={achievement.image.src}
			alt={achievement.image.alt}
			width={achievement.image.width}
			height={achievement.image.height}
			loading="lazy"
			class="w-full rounded-xl ring-1 ring-white/10 lg:col-span-2"
		/>
	</article>
</section>
