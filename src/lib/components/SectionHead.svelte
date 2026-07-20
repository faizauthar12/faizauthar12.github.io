<script lang="ts">
	import Prompt from './Prompt.svelte';

	interface Props {
		path?: string;
		cmd: string;
		title: string;
		subtitle?: string;
	}

	let { path = '~', cmd, title, subtitle }: Props = $props();
</script>

<header class="mb-8">
	<Prompt {path} {cmd} />
	<h1 class="mt-4 font-display text-3xl leading-[1.1] font-bold tracking-[-0.02em]">{title}</h1>
	{#if subtitle}
		<p class="mt-2 max-w-160 text-md text-fg-2">{subtitle}</p>
	{/if}
</header>
