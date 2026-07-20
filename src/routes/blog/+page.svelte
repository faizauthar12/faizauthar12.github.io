<script lang="ts">
	import { resolve } from '$app/paths';
	import SectionHead from '$lib/components/SectionHead.svelte';

	let { data } = $props();
</script>

<svelte:head><title>Writing — faiz.sh</title></svelte:head>

<SectionHead
	path="~/blog"
	cmd="ls -lh *.md | sort -r"
	title="Writing"
	subtitle="Errr. I will write down a blog here, maybe..."
/>

<div class="divide-y divide-line overflow-hidden rounded-md border border-line bg-bg-2">
	{#each data.posts as post (post.slug)}
		<a
			class="grid grid-cols-[120px_1fr_80px] items-start gap-5 p-6 transition-colors duration-100 hover:bg-bg-3"
			href={resolve('/blog/[slug]', { slug: post.slug })}
		>
			<div class="pt-1 font-mono text-sm text-fg-3">{post.date}</div>
			<div>
				<h3 class="mb-1.5 font-sans text-lg font-semibold tracking-[-0.01em] text-fg-0">
					{post.title}
					{#if post.draft}
						<span class="tag tag-accent ml-1 align-middle">draft</span>
					{/if}
				</h3>
				<p class="mb-2.5 leading-[1.55] text-fg-2">{post.teaser}</p>
				<div class="flex gap-1.5">
					{#each post.tags as tag (tag)}
						<span class="tag">{tag}</span>
					{/each}
				</div>
			</div>
			<div class="pt-1.5 text-right font-mono text-xs text-fg-3">
				{post.read}<br />
				<span class="text-accent">read →</span>
			</div>
		</a>
	{/each}
</div>

<div class="mt-8 flex justify-between font-mono text-sm text-fg-2">
	<span>{data.posts.length} posts</span>
	<span><span class="text-accent">→</span> /rss · /atom · /sitemap.xml</span>
</div>
