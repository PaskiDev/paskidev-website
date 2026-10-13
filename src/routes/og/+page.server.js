import { content } from '$lib/server/cms.js';

// Only the chrome's words. The card says the name, the stack and the host, and
// nothing that would need translating.
export const load = async ({ fetch }) => {
	const { strings } = await content(fetch);
	return { strings };
};
