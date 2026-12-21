<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';

	import { getColor } from '#lib/theme.ts';
</script>

<section class="space-y-8">
	{#each personalInfo.certificationsPage as cert (cert.name)}
		<div
			class="relative overflow-hidden rounded-2xl border-4 p-8 shadow-2xl"
			style="background: linear-gradient(to right, {getColor(cert.theme.gradientFrom)}, {getColor(
				cert.theme.gradientVia
			)}, {getColor(cert.theme.gradientTo)}); border-color: {getColor(cert.theme.borderColor)};"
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
							style="color: {getColor(cert.theme.badgeTextColor)}"
						>
							<path
								fill-rule="evenodd"
								d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
								clip-rule="evenodd"
							/>
						</svg>
						<span class="text-sm font-bold" style="color: {getColor(cert.theme.badgeTextColor)}">
							CERTIFICATION
						</span>
					</div>

					<h2 class="mb-3 text-4xl font-bold text-white">📜 {cert.name}</h2>
					<p
						class="mb-2 text-xl font-medium"
						style="color: {getColor(cert.theme.textPrimaryColor)}"
					>
						{cert.issuer} • {cert.date}
					</p>
					<p class="mb-4" style="color: {getColor(cert.theme.textSecondaryColor)}">
						{cert.description}
					</p>

					<div class="flex flex-wrap gap-2">
						{#each cert.tags as tag (tag)}
							<span
								class="rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm"
							>
								{tag}
							</span>
						{/each}
					</div>
				</div>

				<div class="flex-shrink-0 lg:w-96">
					<a
						href={cert.pdfUrl}
						target="_blank"
						rel="noopener"
						class="group relative block cursor-zoom-in"
					>
						<img
							src={cert.imageUrl}
							alt="{cert.name} certificate"
							width="1200"
							height="849"
							loading="lazy"
							class="w-full rounded-xl border-4 border-white/50 bg-white/10 p-4 shadow-2xl transition-transform group-hover:scale-105"
						/>
						<div
							class="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-black/0 opacity-0 transition-all group-hover:bg-black/30 group-hover:opacity-100"
						>
							<svg
								class="h-16 w-16 text-white transition-opacity"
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
					<p class="mt-2 text-center text-xs" style="color: {getColor(cert.theme.accentColor)}">
						Click to view full certificate
					</p>
				</div>
			</div>
		</div>
	{/each}
</section>
