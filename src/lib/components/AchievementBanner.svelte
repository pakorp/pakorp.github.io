<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	const achievement = personalInfo.koodAchievement;
</script>

<section class="mb-16">
	<div
		class="bg-gradient-to-r {achievement.theme
			.gradient} rounded-2xl border-4 p-8 shadow-2xl {achievement.theme
			.borderColor} relative overflow-hidden"
	>
		<div class="absolute top-0 right-0 -mt-32 -mr-32 h-64 w-64 rounded-full bg-white/10"></div>

		<div class="relative flex flex-col items-center gap-8 lg:flex-row">
			<div class="flex-1">
				<div
					class="inline-flex items-center gap-2 {achievement.theme
						.badgeBackground} mb-4 rounded-full px-4 py-2 backdrop-blur-sm"
				>
					<svg
						class="h-6 w-6 {achievement.theme.badgeTextColor}"
						fill="currentColor"
						viewBox="0 0 20 20"
					>
						<path d={achievement.badge.icon} />
					</svg>
					<span class="{achievement.theme.badgeTextColor} text-sm font-bold">
						{achievement.badge.text}
					</span>
				</div>

				<h2 class="text-4xl font-bold {achievement.theme.textColors.title} mb-3">
					{achievement.title}
				</h2>
				<p class="text-xl {achievement.theme.textColors.subtitle} mb-2 font-medium">
					{achievement.subtitle}
				</p>
				<p class="{achievement.theme.textColors.description} mb-4">{achievement.description}</p>

				<div class="flex flex-wrap gap-2">
					{#each achievement.tags as tag, i (i)}
						<span
							class="px-3 py-1 {achievement.theme
								.tagBackground} rounded-full text-xs font-bold text-white backdrop-blur-sm"
						>
							{tag}
						</span>
					{/each}
				</div>
			</div>

			<div class="flex-shrink-0 lg:w-96">
				<img
					src={achievement.image.src}
					alt={achievement.image.alt}
					width={achievement.image.width}
					height={achievement.image.height}
					class="w-full rounded-xl border-4 border-white/50 shadow-2xl"
				/>
			</div>
		</div>
	</div>
</section>
