import { fail } from '@sveltejs/kit';
import { requestMagicLink } from '$lib/server/portal.js';

export const actions = {
	default: async ({ request, fetch }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '')
			.trim()
			.toLowerCase();

		if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
			return fail(400, { email, problem: 'That address is not well-formed.' });
		}

		let response;
		try {
			response = await requestMagicLink(fetch, email);
		} catch {
			return fail(502, { email, problem: 'Could not reach the sign-in service. Try again.' });
		}

		if (!response.ok) {
			return fail(502, { email, problem: 'The sign-in service refused the request.' });
		}

		// The portal answers the same way whether or not the address is on the
		// list, and so does this page.
		return { sent: true, email };
	}
};
