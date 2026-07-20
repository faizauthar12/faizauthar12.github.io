<script lang="ts">
	interface Props {
		path?: string;
		cmd: string;
		out?: string;
		user?: string;
	}

	let { path = '~', cmd, out, user = 'faiz' }: Props = $props();
</script>

<div class="font-mono text-sm leading-[1.7]">
	<div>
		<span class="text-ok">{user}@arch</span><span class="text-fg-2">:</span><span class="text-info"
			>{path}</span
		><span class="text-fg-2">$ </span><span class="text-fg-0">{cmd}</span>
	</div>
	{#if out}
		<div class="whitespace-pre-wrap text-fg-1">{out}</div>
	{/if}
</div>
