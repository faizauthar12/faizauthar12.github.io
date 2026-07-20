import { error } from '@sveltejs/kit';
import { loadPost } from '$lib/posts';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const post = await loadPost(params.slug);
	if (!post) error(404, 'post not found');
	return { post };
};
