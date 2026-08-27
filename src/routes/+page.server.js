import { content } from '$lib/server/cms.js';

export const load = async ({ fetch }) => {
	const { notes, workGroups, live } = await content(fetch);
	return { notes: notes.slice(0, 3), workGroups, live };
};
