import { error } from '@sveltejs/kit';
import { cardPath } from '$lib/server/card.js';
import { noteBySlug } from '$lib/server/cms.js';
import { redactBody } from '$lib/redact.js';

// Passages inside a note can still be gated even though the note is public:
// the body is walked here and what the reader has not earned is dropped before
// it is serialised.
export const load = async ({ params, locals, fetch }) => {
	const note = await noteBySlug(params.slug, fetch, locals.locale);
	if (!note) error(404, 'No note under that name.');

	const { blocks, hidden, needs } = redactBody(note.body, locals.customer?.role ?? null);
	const { body, ...rest } = note;

	const card = cardPath(params.slug, locals.locale);

	return { note: rest, card, blocks, hidden, needs, signedIn: Boolean(locals.customer) };
};
