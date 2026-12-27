import { content } from '$lib/server/cms.js';
import { sitemap } from '$lib/sitemap.js';

export const prerender = true;

export const GET = async ({ fetch, url }) => {
	const { notes } = await content(fetch);
	return new Response(
		sitemap(
			notes.map((note) => note.slug),
			url.origin
		),
		{ headers: { 'content-type': 'application/xml' } }
	);
};
