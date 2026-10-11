import { content } from '$lib/server/cms.js';

export const load = async ({ fetch, locals }) => {
	const { notes } = await content(fetch, locals.locale);
	return { notes };
};
