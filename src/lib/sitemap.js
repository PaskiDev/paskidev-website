import { LOCALES, alternates, href } from './locale.js';

// /og is left out on purpose: it is the source of the social card and noindex.
const PAGES = ['/', '/notes', '/work', '/about'];

const link = ({ hreflang, href }) =>
	`<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`;

// Every page in every language, each with the same alternates its own <head>
// declares, so the two can never disagree.
export const sitemap = (slugs, origin) => {
	const paths = [...PAGES, ...slugs.map((slug) => `/notes/${slug}`)];
	const urls = paths.flatMap((path) =>
		LOCALES.map((locale) =>
			[
				'<url>',
				`<loc>${origin + href(path, locale)}</loc>`,
				...alternates(path, origin).map(link),
				'</url>'
			].join('\n')
		)
	);
	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		...urls,
		'</urlset>',
		''
	].join('\n');
};
