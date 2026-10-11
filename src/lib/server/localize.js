// Translations reach the site one node at a time. The Delivery API's listing
// ignores `?locale=`; only its by-path endpoint merges a locale's overrides,
// and it returns blocks, title and SEO but never `meta`. So the listing keeps
// supplying the structural meta (date, order, priority, family) and each node's
// translated words are laid over it here.
//
// Where the words live per locale: the body in the block overrides, the title
// in the locale's meta title, and the excerpt (a note's summary, a work entry's
// one-liner) in the locale's meta `seo.description`.

export const pathOf = (node, byId) => {
	const parts = [];
	for (let at = node; at; at = at.parent_id ? byId.get(at.parent_id) : null) parts.unshift(at.slug);
	return parts.join('/');
};

// What a node is, said outright in `meta.family`. Nodes imported from the React
// site predate that field, so `source_path` — which records where their copy
// came from — stands in for them. New nodes should set family and nothing else:
// source_path describes history, not shape, and leaning on it was why the first
// entries written through the API never appeared.
export const familyOf = (node) => {
	const declared = node.meta?.family;
	if (declared === 'note' || declared === 'work' || declared === 'about') return declared;

	const from = node.meta?.source_path ?? '';
	if (from.includes('devlog.entries')) return 'note';
	if (from.includes('projects.items')) return 'work';
	if (from.includes('about.body')) return 'about';
	return null;
};

export const needsLocalizing = (node) =>
	node.status === 'published' && (node.slug === 'ui' || familyOf(node) !== null);

export const localizeNode = (node, loc, locale) => {
	if (locale === 'en' || !loc?.translated) return { ...node, lang: 'en' };
	return {
		...node,
		title: loc.title || node.title,
		blocks: loc.blocks ?? node.blocks,
		meta: { ...node.meta, excerpt: loc.seo?.description || node.meta?.excerpt },
		lang: locale
	};
};
