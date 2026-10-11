import { content } from '$lib/server/cms.js';
import { splitPath } from '$lib/locale.js';

// The chrome's words are resolved once, in the layout, so every route below
// gets them through its own `data` without asking again.
export const load = async ({ locals, fetch, url }) => {
	const { strings } = await content(fetch, locals.locale);
	return { customer: locals.customer, strings, locale: locals.locale, rest: splitPath(url.pathname).rest };
};
