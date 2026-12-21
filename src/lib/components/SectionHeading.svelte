<script lang="ts">
	// Section title with a small monospace index, e.g. "02  Experience".
	let { index, title, id }: { index: string; title: string; id?: string } = $props();
</script>

<div class="mb-8 flex items-baseline gap-3">
	<span class="font-mono text-xs text-cyan-400">{index}</span>
	<h2 {id} class="scroll-mt-20 text-2xl font-semibold tracking-tight text-zinc-100">{title}</h2>
	<span class="ml-2 h-px flex-1 self-center bg-gradient-to-r from-white/10 to-transparent"></span>
</div>
