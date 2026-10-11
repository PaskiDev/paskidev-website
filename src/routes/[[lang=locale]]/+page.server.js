import { content } from '$lib/server/cms.js';

export const load = async ({ fetch, locals }) => {
	const { notes, work, live } = await content(fetch, locals.locale);

	// The front page is the void register: three notes, and only the projects
	// that have focus. The full grouped table is /work's job. The fallback is
	// not decoration — if nothing is marked focus, an empty section here would
	// read as a broken page rather than as a short one.
	const focus = work.filter((item) => item.priority === 'focus');

	return {
		notes: notes.slice(0, 3),
		focus: focus.length ? focus : work.slice(0, 3),
		live
	};
};
