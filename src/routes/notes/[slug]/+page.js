import { error } from '@sveltejs/kit';
import { noteBySlug } from '$lib/content.js';

export const load = ({ params }) => {
	const note = noteBySlug(params.slug);
	if (!note) error(404, 'No note under that name.');
	return { note };
};
