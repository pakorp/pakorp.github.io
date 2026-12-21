<script lang="ts">
	// Small inline icons, sized and coloured (currentColor) by the caller. See icons.ts.
	import { iconDefs, type IconName } from './icons.ts';

	let { name, class: className = 'h-4 w-4' }: { name: IconName; class?: string } = $props();
	const icon = $derived(iconDefs[name]);
</script>

<svg
	class={className}
	viewBox="0 0 {icon.box ?? 24} {icon.box ?? 24}"
	fill={icon.stroke ? 'none' : 'currentColor'}
	stroke={icon.stroke ? 'currentColor' : undefined}
	stroke-width={icon.stroke}
	stroke-linecap={icon.stroke ? 'round' : undefined}
	stroke-linejoin={icon.stroke ? 'round' : undefined}
	aria-hidden="true"
>
	<path
		d={icon.d}
		fill-rule={icon.evenodd ? 'evenodd' : undefined}
		clip-rule={icon.evenodd ? 'evenodd' : undefined}
	/>
</svg>
