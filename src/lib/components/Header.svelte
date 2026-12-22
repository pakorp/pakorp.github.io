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

<header
	class="sticky top-0 z-50 border-b-4 border-indigo-400 bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-2xl print:hidden"
>
	<div class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
		<a href={resolve('/')} class="flex items-center gap-2.5 font-bold text-white drop-shadow-sm">
			<span
				class="grid h-7 w-7 place-items-center rounded-md bg-white/20 font-mono text-xs font-bold text-white ring-1 ring-white/40"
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
							? 'bg-white/25 font-semibold text-white shadow-sm'
							: 'text-blue-50 hover:bg-white/15 hover:text-white'
					]}
				>
					{link.label}
				</a>
			{/each}
			<span class="mx-1 hidden h-4 w-px bg-white/30 sm:block"></span>
			<a
				href="https://{personalInfo.basic.github}"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="GitHub"
				class="hidden rounded-md p-1.5 text-blue-50 transition-colors hover:bg-white/15 hover:text-white sm:block"
			>
				<Icon name="github" />
			</a>
		</nav>
	</div>
</header>
