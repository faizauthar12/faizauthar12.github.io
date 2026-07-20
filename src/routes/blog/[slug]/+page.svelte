<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Attachment } from 'svelte/attachments';
	import Prompt from '$lib/components/Prompt.svelte';

	let { data } = $props();

	const post = $derived(data.post);
	const Content = $derived(data.post.content);

	interface TocEntry {
		id: string;
		text: string;
		level: number;
	}

	let toc = $state<TocEntry[]>([]);

	function slugify(text: string): string {
		return text
			.toLowerCase()
			.trim()
			.replace(/[^\w]+/g, '-')
			.replace(/^-+|-+$/g, '');
	}

	// Factory keyed on slug so the attachment re-runs after client-side post navigation
	function collectToc(slug: string): Attachment<HTMLElement> {
		return (node) => {
			void slug;
			const entries: TocEntry[] = [];
			const seen: string[] = [];
			for (const heading of node.querySelectorAll<HTMLHeadingElement>('h1, h2, h3')) {
				const text = heading.textContent ?? '';
				if (!heading.id) {
					let id = slugify(text) || 'section';
					while (seen.includes(id)) id = `${id}-x`;
					heading.id = id;
				}
				seen.push(heading.id);
				entries.push({ id: heading.id, text, level: Number(heading.tagName[1]) });
			}
			toc = entries;
		};
	}
</script>

<svelte:head><title>{post.title} — faiz.sh</title></svelte:head>

<div class="lg:grid lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-10">
	<article class="mx-auto w-full max-w-170">
		<Prompt path="~/blog" cmd="cat {post.slug}.md" />

		<header class="mt-4 mb-8">
			<h1 class="font-display text-2xl leading-[1.15] font-bold tracking-[-0.02em]">
				{post.title}
			</h1>
			<div class="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-fg-2">
				<span>{post.date}</span>
				<span>·</span>
				<span>{post.read}</span>
				<span>·</span>
				{#each post.tags as tag (tag)}
					<span class="tag">{tag}</span>
				{/each}
				{#if post.draft}
					<span class="tag tag-accent">draft</span>
				{/if}
			</div>
		</header>

		<div
			{@attach collectToc(post.slug)}
			class="prose max-w-none prose-invert prose-headings:scroll-mt-20 prose-headings:font-display prose-headings:tracking-[-0.01em] prose-a:text-accent prose-blockquote:border-accent-line prose-code:font-mono"
		>
			<Content />
		</div>

		<footer class="mt-12 border-t border-line pt-6 font-mono text-sm">
			<a class="text-fg-2 transition-colors duration-100 hover:text-accent" href={resolve('/blog')}>
				← cd ~/blog
			</a>
		</footer>
	</article>

	{#if toc.length > 0}
		<aside class="hidden lg:block">
			<nav aria-label="Table of contents" class="sticky top-20 font-mono text-sm">
				<div class="mb-3 text-xs text-fg-3">// on this page</div>
				<ul class="flex flex-col gap-2 border-l border-line pl-3">
					{#each toc as entry (entry.id)}
						<li style:padding-left="{(entry.level - 1) * 12}px">
							<a
								class="text-fg-2 transition-colors duration-100 hover:text-accent"
								href="#{entry.id}"
							>
								{entry.text}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		</aside>
	{/if}
</div>
