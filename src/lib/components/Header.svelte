<script lang="ts">
	import { personalInfo } from '#lib/data/data.ts';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Icon from '#lib/components/icons/Icon.svelte';

	const links = [
		{ href: resolve('/'), label: 'Home' },
		{ href: resolve('/projects'), label: 'Projects' },
		{ href: resolve('/certs'), label: 'Certifications' }
	];
	const isCurrent = (href: string) => page.url.pathname === href;
</script>

<header class="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/75 backdrop-blur-md">
	<div class="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
		<a href={resolve('/')} class="flex items-center gap-2.5 font-semibold text-zinc-100">
			<span
				class="grid h-7 w-7 place-items-center rounded-md bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300 ring-1 ring-cyan-400/30"
			>
				PK
			</span>
			<span class="hidden sm:inline">{personalInfo.basic.name}</span>
		</a>

		<nav class="flex items-center gap-1 text-sm">
			{#each links as link (link.href)}
				<a
					href={link.href}
					aria-current={isCurrent(link.href) ? 'page' : undefined}
					class={[
						'rounded-md px-2.5 py-1.5 transition-colors',
						isCurrent(link.href)
							? 'bg-white/5 text-zinc-100'
							: 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100'
					]}
				>
					{link.label}
				</a>
			{/each}
			<span class="mx-1 hidden h-4 w-px bg-white/10 sm:block"></span>
			<a
				href="https://{personalInfo.basic.github}"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub"
				class="hidden rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100 sm:block"
			>
				<Icon name="github" />
			</a>
		</nav>
	</div>
</header>
