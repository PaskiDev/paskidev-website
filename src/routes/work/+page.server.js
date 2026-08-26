import { content } from '$lib/server/cms.js';

export const load = async ({ fetch }) => {
	const { work } = await content(fetch);
	return { work };
};
