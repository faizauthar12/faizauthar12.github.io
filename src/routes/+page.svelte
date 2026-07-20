<script lang="ts">
	import AsciiHR from '$lib/components/AsciiHR.svelte';
	import Prompt from '$lib/components/Prompt.svelte';

	const stack = [
		{ cat: 'lang', items: ['Go', 'SQL', 'Bash', 'a little Rust'] },
		{ cat: 'infra', items: ['Postgres', 'Redis', 'Kafka', 'Docker'] },
		{ cat: 'cloud', items: ['AWS', 'Cloudflare', 'Hetzner', 'Fly.io'] },
		{ cat: 'tools', items: ['Neovim', 'tmux', 'lazygit', 'k9s'] }
	];

	const highlights = [
		[
			'2025',
			'Shipped a 200k req/min inventory sync service in Go. Zero downtime migration off a PHP monolith.'
		],
		['2024', 'Ran the reliability squad at $dayjob. Cut p99 from 1.8s → 240ms.'],
		['2018', 'First open-source kernel PR merged upstream (Mi4i / ferrari).'],
		['2016', 'LineageOS 14.1 for Samsung Galaxy Fame, featured on xda-developers.'],
		['2015', 'Graduated. Bought a $120 Zuk Z2. Bricked it twice in the first week.']
	];

	const now = [
		['# reading', 'Designing Data-Intensive Applications'],
		['# learning', 'Rust, slowly. For the brain.'],
		['# building', 'A tiny htmx admin panel for myself'],
		['# listening', 'C418 · aphex twin · late-night lofi']
	];
</script>

<svelte:head><title>Faiz Authar — faiz.sh</title></svelte:head>

<section class="mb-16">
	<Prompt cmd="whoami" />
	<h1 class="mt-3.5 font-display text-4xl leading-[1.02] font-bold tracking-[-0.03em]">
		Faiz Authar<span class="text-accent">.</span>
	</h1>
	<p class="mt-4.5 max-w-155 text-lg leading-normal text-fg-1">
		Backend engineer writing <span class="font-mono text-accent">Go</span> for a living. Former ROM
		cook on <span class="font-mono">xda-developers</span>. I still miss the smell of a freshly built
		<span class="font-mono">boot.img</span>.
	</p>

	<div class="mt-6 flex flex-wrap gap-2.5">
		<button class="btn btn-primary">$ cat résumé.pdf</button>
		<!-- <button class="btn">$ ssh into mailbox</button> -->
		<a class="btn btn-ghost" href="https://github.com/faizauthar12">github/faizauthar12</a>
	</div>

	<div class="mt-8 flex flex-wrap gap-3.5">
		<span class="tag tag-accent"><span class="dot"></span>open to contract work</span>
		<span class="tag">jakarta, id</span>
		<span class="tag">utc+7</span>
		<span class="tag">currently: distributed systems</span>
	</div>
</section>

<AsciiHR label="// about" />

<section class="my-12 grid grid-cols-[2fr_1fr] gap-12">
	<div>
		<h2 class="mb-4.5 font-display text-2xl tracking-[-0.02em]">
			A brief <span class="text-accent">./init</span>
		</h2>
		<div class="flex flex-col gap-4 text-md leading-[1.75] text-fg-1">
			<p>
				I spend most of my day making Go services talk to Postgres, Kafka and each other without
				falling over. APIs, queues, event-driven stuff, the occasional
				<span class="font-mono">panic()</span> at 2am.
			</p>
			<p>
				Before Go paid the bills I was nineteen and compiling kernels for a
				<span class="font-mono text-accent">Lenovo Zuk Z2</span> in my bedroom. That's where I learned
				what a stack trace really means — when the only feedback is a black screen and the smell of a
				soft-bricked phone.
			</p>
			<p>
				This site is a small, hand-rolled thing. No tracker. View the source, I'll buy you a coffee
				if you find anything bloated.
			</p>
		</div>
	</div>

	<aside class="self-start overflow-hidden rounded-md border border-line">
		<div class="term-head">
			<div class="term-dots"><i></i><i></i><i></i></div>
			<span>now.txt</span>
		</div>
		<div class="flex flex-col gap-2.5 p-4 font-mono text-sm leading-[1.8] text-fg-1">
			{#each now as [heading, line] (heading)}
				<div>
					<div class="text-fg-3">{heading}</div>
					<div>{line}</div>
				</div>
			{/each}
			<div class="mt-1 text-xs text-fg-3">last edited 2026-04-18</div>
		</div>
	</aside>
</section>

<AsciiHR label="// stack" />

<section class="my-12">
	<h2 class="mb-4.5 font-display text-2xl tracking-[-0.02em]">Day-to-day stack</h2>
	<div class="grid grid-cols-4 gap-3">
		{#each stack as { cat, items } (cat)}
			<div class="rounded-md border border-line bg-bg-2 p-4">
				<div class="mb-2.5 font-mono text-xs text-accent">// {cat}</div>
				{#each items as item (item)}
					<div class="font-mono text-sm leading-[1.8] text-fg-1">
						<span class="text-fg-3">→</span>
						{item}
					</div>
				{/each}
			</div>
		{/each}
	</div>
</section>

<AsciiHR label="// highlights" />

<section class="my-12">
	<h2 class="mb-6 font-display text-2xl tracking-[-0.02em]">Selected work &amp; moments</h2>
	<div class="flex flex-col divide-y divide-line">
		{#each highlights as [year, text] (year)}
			<div class="grid grid-cols-[80px_1fr_auto] items-start gap-5 py-4">
				<div class="pt-0.5 font-mono text-sm text-accent">{year}</div>
				<div class="text-md leading-[1.55] text-fg-1">{text}</div>
				<div class="pt-1 font-mono text-xs text-fg-3">↗</div>
			</div>
		{/each}
	</div>
</section>
