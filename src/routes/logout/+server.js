import { redirect } from '@sveltejs/kit';
import { clearSession } from '$lib/server/portal.js';

export const POST = ({ cookies }) => {
	clearSession(cookies);
	redirect(303, '/');
};
