import { content } from '$lib/server/cms.js';

export const load = async ({ fetch }) => {
	const { about } = await content(fetch);
	return { about };
};
