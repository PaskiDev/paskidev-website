import adapter from '@sveltejs/adapter-node';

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

		// adapter-node, not static: the subscriber wall is applied on the server,
		// so gated blocks never reach a browser that is not entitled to them.
		adapter: adapter()
	}
};
