<script lang="ts">
	// A row of toggle buttons that picks one option, or none ("All"). Used by the certificates page.
	let {
		label,
		options,
		value = $bindable(null)
	}: { label: string; options: string[]; value: string | null } = $props();

	const base =
		'rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300';
	const off = 'border-gray-600 text-gray-300 hover:border-gray-400 hover:text-white';
	const on = 'border-blue-400 bg-blue-600 text-white';
</script>

<div role="group" aria-label={label} class="flex flex-wrap items-center gap-2">
	<span class="mr-1 text-sm font-semibold text-gray-400">{label}</span>
	{#each [null, ...options] as option (option)}
		<button
			type="button"
			class="{base} {value === option ? on : off}"
			aria-pressed={value === option}
			onclick={() => (value = option)}
		>
			{option ?? 'All'}
		</button>
	{/each}
</div>
