import { svelte } from '@sveltejs/vite-plugin-svelte';

// The component tests render Prose on the server, so the plugin is enough —
// pulling in sveltekit() here would drag $app and $env into a plain node run.
export default {
	plugins: [svelte()],
	resolve: { alias: { $lib: new URL('./src/lib', import.meta.url).pathname } }
};
