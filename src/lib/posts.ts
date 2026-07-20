import type { Component } from 'svelte';

export interface PostMeta {
	title: string;
	date: string;
	tags: string[];
	teaser: string;
	read: string;
	draft?: boolean;
}

export interface Post extends PostMeta {
	slug: string;
}

const metaModules = import.meta.glob<PostMeta>('./posts/*.md', {
	eager: true,
	import: 'metadata'
});

export const posts: Post[] = Object.entries(metaModules)
	.map(([path, metadata]) => ({
		...metadata,
		slug: (path.split('/').pop() ?? path).replace('.md', '')
	}))
	.sort((a, b) => b.date.localeCompare(a.date));

const contentModules = import.meta.glob<{ default: Component }>('./posts/*.md');

export async function loadPost(slug: string): Promise<(Post & { content: Component }) | null> {
	const loader = contentModules[`./posts/${slug}.md`];
	const meta = posts.find((post) => post.slug === slug);
	if (!loader || !meta) return null;
	const module = await loader();
	return { ...meta, content: module.default };
}
