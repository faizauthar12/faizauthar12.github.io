<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const items = [
		{ href: '/', label: '~/' },
		{ href: '/work', label: 'work/' },
		{ href: '/blog', label: 'blog/' },
		{ href: '/uses', label: 'uses/' }
	] as const;

	function isActive(href: string): boolean {
		const path = page.url.pathname;
		return href === '/' ? path === '/' : path.startsWith(href);
	}
</script>

<nav
	aria-label="Main navigation"
	class="sticky top-0 z-10 flex items-center gap-1 border-b border-line bg-bg-1 px-6 py-3.5 font-mono text-sm"
>
	<div class="mr-6 flex items-center gap-2">
		<span class="dot"></span>
		<span class="font-semibold text-fg-0">faiz.sh</span>
	</div>
	<div class="flex flex-1 gap-0.5">
		{#each items as item (item.href)}
			<a
				href={resolve(item.href)}
				aria-current={isActive(item.href) ? 'page' : undefined}
				class="rounded-sm border border-transparent px-2.5 py-1.5 text-fg-1 transition-colors duration-100 hover:text-fg-0 aria-[current=page]:border-accent-line aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent"
			>
				{item.label}
			</a>
		{/each}
	</div>
	<div class="flex items-center gap-2.5 text-fg-2">
		<span class="text-xs">uptime 4y 238d</span>
		<span class="kbd">⌘K</span>
	</div>
</nav>
