import adapter from '@sveltejs/adapter-node';

/** @type {import('@sveltejs/kit').Config} */
export default {
	kit: {
		// adapter-node, not static: the subscriber wall is applied on the server,
		// so gated blocks never reach a browser that is not entitled to them.
		adapter: adapter()
	}
};
