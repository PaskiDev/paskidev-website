import { error } from '@sveltejs/kit';
import { noteBySlug } from '$lib/content.js';
import { redactBody } from '$lib/redact.js';

// Notes are open, but a passage inside one need not be. Same walk as the log
// entries: what the reader has not earned is dropped before it is serialised.
export const load = ({ params, locals }) => {
	const note = noteBySlug(params.slug);
	if (!note) error(404, 'No note under that name.');

	const { blocks, hidden, needs } = redactBody(note.body, locals.customer?.role ?? null);
	const { body, ...rest } = note;

	return { note: rest, blocks, hidden, needs, signedIn: Boolean(locals.customer) };
};
