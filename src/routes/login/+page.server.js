import { fail } from '@sveltejs/kit';
import { content } from '$lib/server/cms.js';
import { requestMagicLink } from '$lib/server/portal.js';
import { t } from '$lib/strings.js';

export const actions = {
	default: async ({ request, fetch }) => {
		const { strings } = await content(fetch);
		const form = await request.formData();
		const email = String(form.get('email') ?? '')
			.trim()
			.toLowerCase();

		if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
			return fail(400, { email, problem: t(strings, 'login.badEmail') });
		}

		let response;
		try {
			response = await requestMagicLink(fetch, email);
		} catch {
			return fail(502, { email, problem: t(strings, 'login.unreachable') });
		}

		if (!response.ok) {
			return fail(502, { email, problem: t(strings, 'login.refused') });
		}

		// The portal answers the same way whether or not the address is on the
		// list, and so does this page.
		return { sent: true, email };
	}
};
