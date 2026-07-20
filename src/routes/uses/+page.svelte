<script lang="ts">
	import SectionHead from '$lib/components/SectionHead.svelte';

	const groups = [
		{
			cat: 'editor & shell',
			items: [
				['Zed + VS Code', 'daily drivers'],
				['GoLand · WebStorm · DataGrip', 'jetbrains, when it gets serious'],
				['Neovim 0.12', 'my own lazy.nvim config · for the ssh moments'],
				['zsh + oh-my-zsh', 'agnoster · autosuggestions · fzf everywhere'],
				['Ghostty', 'terminal of choice, gpu-fast']
			]
		},
		{
			cat: 'hardware',
			items: [
				['Desktop — Ryzen 5 3600 · RX 6600 · 16GB', 'ASRock B550M Steel Legend'],
				['MacBook Air 13″ M4', '16GB / 256GB · the quiet one'],
				['MonsGeek M1W', 'aluminum 75% · Gateron Oil King'],
				['Razer DeathAdder Essential', '6400 dpi of muscle memory']
			]
		},
		{
			cat: 'os & runtime',
			items: [
				['Arch Linux', 'linux-tkg kernel · rolling forever · btw'],
				['GNOME on Wayland', 'boring and it works'],
				['Docker', 'everything runs in a box'],
				['Go + Bun', 'backend by day, tooling by night']
			]
		}
	];
</script>

<svelte:head><title>/uses — faiz.sh</title></svelte:head>

<SectionHead
	cmd="cat uses.md"
	title="/uses"
	subtitle="The gear and software I reach for most days. Inspired by @wesbos. Updated when I change something, not on a schedule."
/>

<div class="grid grid-cols-2 gap-6">
	{#each groups as group (group.cat)}
		<section class="rounded-md border border-line bg-bg-2 p-6">
			<h3 class="mb-4 font-mono text-sm font-semibold text-accent">## {group.cat}</h3>
			<div class="flex flex-col gap-3">
				{#each group.items as [name, note], i (name)}
					<div class="flex items-baseline gap-3.5">
						<span class="w-5 shrink-0 font-mono text-fg-3">{String(i + 1).padStart(2, '0')}</span>
						<div>
							<div class="font-medium text-fg-0">{name}</div>
							<div class="font-mono text-xs text-fg-2">// {note}</div>
						</div>
					</div>
				{/each}
			</div>
		</section>
	{/each}
</div>

<div class="mt-8 text-center font-mono text-xs text-fg-3">
	last updated 2026-07-20 · <span class="text-accent">git log --follow uses.md</span>
</div>
