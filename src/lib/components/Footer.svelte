<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import Icon from '#lib/components/icons/Icon.svelte';
	// Set when the page is prerendered, i.e. the year of the last build.
	const year = new Date().getFullYear();
	const { name, email, github, linkedin } = personalInfo.basic;
</script>

<footer class="border-t border-white/5">
	<div
		class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-zinc-500 sm:flex-row sm:px-8"
	>
		<p>© {year} {name} · Built with SvelteKit and Tailwind CSS</p>
		<div class="flex items-center gap-1">
			<a href="mailto:{email}" aria-label="Email" class="rounded-md p-2 hover:text-zinc-200">
				<Icon name="mail" />
			</a>
			<a
				href="https://{github}"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub"
				class="rounded-md p-2 hover:text-zinc-200"
			>
				<Icon name="github" />
			</a>
			<a
				href="https://{linkedin}"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="LinkedIn"
				class="rounded-md p-2 hover:text-zinc-200"
			>
				<Icon name="linkedin" />
			</a>
		</div>
	</div>
</footer>
