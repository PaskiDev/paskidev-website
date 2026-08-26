import { content } from '$lib/server/cms.js';

export const load = async ({ fetch }) => {
	const { notes } = await content(fetch);
	return { notes };
};
