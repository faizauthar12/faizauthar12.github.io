<script lang="ts">
	interface Props {
		char?: string;
		label?: string;
	}

	let { char = '─', label }: Props = $props();

	const chars = $derived(char.repeat(80));
</script>

<div class="flex items-center gap-3 font-mono text-fg-3 select-none">
	<span class="flex-1 overflow-hidden whitespace-nowrap">{chars}</span>
	{#if label}
		<span class="text-xs text-fg-2">{label}</span>
		<span class="flex-1 overflow-hidden whitespace-nowrap">{chars}</span>
	{/if}
</div>
