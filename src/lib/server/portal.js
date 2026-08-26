import { env } from '$env/dynamic/private';

// The portal is svitrio's customer surface for this tenant. It answers on its
// own host and never shares a cookie with us: it hands back tokens, and holding
// them safely is this server's job, not the browser's.
const base = () => (env.PORTAL_URL ?? 'https://portal.paski.dev').replace(/\/+$/, '');
const project = () => env.PORTAL_PROJECT ?? 'web';

export const ACCESS_COOKIE = 'pd_access';
export const REFRESH_COOKIE = 'pd_refresh';

const cookieOptions = {
	path: '/',
	httpOnly: true,
	sameSite: 'lax',
	secure: true,
	maxAge: 60 * 60 * 24 * 30
};

const call = async (fetcher, path, init = {}) =>
	fetcher(`${base()}/portal/${project()}${path}`, {
		...init,
		headers: { 'content-type': 'application/json', ...(init.headers ?? {}) }
	});

/** Ask for a sign-in link. Always accepted, so a stranger cannot use this to
 *  find out who is a customer here. */
export const requestMagicLink = (fetcher, email) =>
	call(fetcher, '/auth/magic', { method: 'POST', body: JSON.stringify({ email }) });

/** Trade the token out of the email for a session. */
export const verifyMagicToken = (fetcher, token) =>
	call(fetcher, '/auth/verify', { method: 'POST', body: JSON.stringify({ token }) });

export const refreshSession = (fetcher, refreshToken) =>
	call(fetcher, '/auth/refresh', {
		method: 'POST',
		body: JSON.stringify({ refresh_token: refreshToken })
	});

export const fetchMe = (fetcher, accessToken) =>
	call(fetcher, '/me', { headers: { authorization: `Bearer ${accessToken}` } });

export const storeSession = (cookies, session) => {
	if (session.access_token) cookies.set(ACCESS_COOKIE, session.access_token, cookieOptions);
	if (session.refresh_token) cookies.set(REFRESH_COOKIE, session.refresh_token, cookieOptions);
};

export const clearSession = (cookies) => {
	cookies.delete(ACCESS_COOKIE, { path: '/' });
	cookies.delete(REFRESH_COOKIE, { path: '/' });
};
