import { content } from '$lib/server/cms.js';

export const load = async ({ fetch, locals }) => {
	const { workGroups } = await content(fetch, locals.locale);
	return { workGroups };
};
