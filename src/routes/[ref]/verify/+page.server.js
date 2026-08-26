import { redirect } from '@sveltejs/kit';
import { storeSession, verifyMagicToken } from '$lib/server/portal.js';

// This path is not ours to choose: the portal builds its sign-in links as
// {base}/{projectRef}/verify?token=…, so the site has to answer there. The ref
// in the URL is carried by the token too, and the portal rejects a mismatch —
// which is why we can hand it straight over without checking it here.
export const load = async ({ url, fetch, cookies }) => {
	const token = url.searchParams.get('token');
	if (!token) return { problem: 'That link is missing its token.' };

	let response;
	try {
		response = await verifyMagicToken(fetch, token);
	} catch {
		return { problem: 'Could not reach the sign-in service. Try the link again.' };
	}

	if (!response.ok) {
		return { problem: 'That link is no longer valid. Links work once, and they expire.' };
	}

	storeSession(cookies, await response.json());
	redirect(303, '/');
};
