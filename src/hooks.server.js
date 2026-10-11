import { splitPath } from '$lib/locale.js';
import {
	ACCESS_COOKIE,
	REFRESH_COOKIE,
	clearSession,
	fetchMe,
	refreshSession,
	storeSession
} from '$lib/server/portal.js';

// Who is asking, resolved once per request. Gating happens on the server, so
// the customer is looked up here rather than trusted from anything the browser
// sends up — the JWT is signed by the portal and we hold no key to check it.
export const handle = async ({ event, resolve }) => {
	event.locals.customer = null;
	event.locals.locale = splitPath(event.url.pathname).locale;
	const render = () =>
		resolve(event, {
			transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.locale)
		});

	let access = event.cookies.get(ACCESS_COOKIE);
	const refresh = event.cookies.get(REFRESH_COOKIE);

	if (!access && !refresh) return render();

	const load = async (token) => {
		if (!token) return null;
		const response = await fetchMe(event.fetch, token);
		return response.ok ? response.json() : null;
	};

	try {
		let me = await load(access);

		// One retry, and only through the refresh token: an expired access
		// token is the normal case, not an error worth showing anybody.
		if (!me && refresh) {
			const renewed = await refreshSession(event.fetch, refresh);
			if (renewed.ok) {
				const session = await renewed.json();
				storeSession(event.cookies, session);
				access = session.access_token;
				me = await load(access);
			} else {
				clearSession(event.cookies);
			}
		}

		event.locals.customer = me;
	} catch {
		// The portal being unreachable must not take the public site down with
		// it: everything outside the wall still renders for a signed-out reader.
		event.locals.customer = null;
	}

	return render();
};
