import adapter from '@sveltejs/adapter-static';

/** @type {import('@sveltejs/kit').Config} */
export default {
	kit: {
		// The policy lives here rather than in the edge config so SvelteKit can
		// hash its own inline bootstrap into it. Served from Caddy it had no
		// hash and no nonce, so the browser refused the script and the app never
		// hydrated — invisible on a server-rendered site until you try to use
		// anything interactive.
		csp: {
			mode: 'hash',
			directives: {
				'default-src': ['self'],
				'script-src': ['self'],
				'style-src': ['self', 'unsafe-inline'],
				'img-src': ['self', 'data:'],
				'font-src': ['self'],
				'connect-src': ['self'],
				'manifest-src': ['self'],
				'frame-ancestors': ['none'],
				'base-uri': ['self'],
				'form-action': ['self'],
				'object-src': ['none']
			}
		},

		// Estática desde 2026-11-30 (GitHub Pages): sin login ni muro de
		// suscriptores; lo restringido nunca se publica (redact lo quita al generar).
		adapter: adapter({ fallback: '404.html' }),
		// Without an origin the canonical, hreflang and og: URLs come out as
		// http://sveltekit-prerender.
		prerender: { origin: 'https://paski.dev', handleHttpError: 'warn' }
	}
};
