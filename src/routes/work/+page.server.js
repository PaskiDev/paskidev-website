import { content } from '$lib/server/cms.js';

export const load = async ({ fetch }) => {
	const { workGroups } = await content(fetch);
	return { workGroups };
};
