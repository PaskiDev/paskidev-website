import { content } from '$lib/server/cms.js';

// The chrome's words are resolved once, in the layout, so every route below
// gets them through its own `data` without asking again.
export const load = async ({ locals, fetch }) => {
	const { strings } = await content(fetch);
	return { customer: locals.customer, strings };
};
