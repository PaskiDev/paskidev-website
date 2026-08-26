import { redirect } from '@sveltejs/kit';
import { content } from '$lib/server/cms.js';
import { storeSession, verifyMagicToken } from '$lib/server/portal.js';
import { t } from '$lib/strings.js';

// This path is not ours to choose: the portal builds its sign-in links as
// {base}/{projectRef}/verify?token=…, so the site has to answer there. The ref
// in the URL is carried by the token too, and the portal rejects a mismatch —
// which is why we can hand it straight over without checking it here.
export const load = async ({ url, fetch, cookies }) => {
	const { strings } = await content(fetch);
	const token = url.searchParams.get('token');
	if (!token) return { problem: t(strings, 'verify.missingToken') };

	let response;
	try {
		response = await verifyMagicToken(fetch, token);
	} catch {
		return { problem: t(strings, 'verify.unreachable') };
	}

	if (!response.ok) {
		return { problem: t(strings, 'verify.invalid') };
	}

	storeSession(cookies, await response.json());
	redirect(303, '/');
};
