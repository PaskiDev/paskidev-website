import { href } from './locale.js';
import { SOCIAL } from './social.js';

// Whose page this is, for the networks that read an author from the page.
// Mastodon shows the profile on the link card only if the account also lists
// the domain under its author attribution settings.
export const FEDIVERSE = '@paskidev@mastodon.social';
export const X_HANDLE = '@paskidev';
// Networks cache a card by its address: change the suffix with the picture.
export const SITE_CARD = '/og.png?v=dark';
export const AUTHOR = 'Pasqual Peñalver';

// Search engines read this one, not social networks. `sameAs` ties the author
// to the same profiles the footer links.
export const noteJsonLd = (note, origin, locale, card = SITE_CARD) => {
	const url = origin + href(`/notes/${note.slug}`, locale);
	return {
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: note.title,
		description: note.summary,
		...(note.tag && { datePublished: note.tag }),
		inLanguage: note.lang,
		url,
		mainEntityOfPage: url,
		image: origin + card,
		author: {
			'@type': 'Person',
			name: AUTHOR,
			url: origin,
			sameAs: SOCIAL.map(({ href }) => href)
		}
	};
};

// `<` is escaped so no text from a note can close the script element.
export const jsonLdTag = (value) =>
	`<script type="application/ld+json">${JSON.stringify(value).replace(/</g, '\\u003c')}</` + 'script>';
