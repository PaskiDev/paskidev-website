import { env } from '$env/dynamic/private';
import { NOTES as BAKED_NOTES, WORK as BAKED_WORK } from '$lib/content.js';
import { DEFAULTS } from '$lib/strings.js';

// Content comes from the svitrio CMS of this tenant. Two rules shape everything
// below:
//
//  1. The CMS must never be able to take the site down. Every read has a
//     timeout and a fallback to the copy baked into the bundle.
//  2. The public Delivery API serves everything *published*, of every project.
//     So nothing gated may ever be published — gated copy stays in `draft` and
//     is read with the Admin API instead. Nothing here reads drafts yet.
const base = () => (env.CMS_URL ?? 'http://172.20.0.1:8100').replace(/\/+$/, '');
const project = () => env.CMS_PROJECT ?? 'web';

const TTL = 30_000;
const TIMEOUT = 2_000;

let cache = { at: 0, value: null };

// The blocks are TipTap documents. The site sets prose as plain paragraphs, so
// the tree is flattened to the text of its top-level blocks and nothing else.
const textOf = (node) => {
	if (typeof node?.text === 'string') return node.text;
	if (!Array.isArray(node?.content)) return '';
	return node.content.map(textOf).join('');
};

const paragraphsOf = (blocks = []) =>
	blocks
		.filter((block) => block.type === 'rich_text')
		.flatMap((block) => block.data?.doc?.content ?? [])
		.filter((node) => node.type === 'paragraph' || node.type === 'heading')
		.map(textOf)
		.map((line) => line.trim())
		.filter(Boolean);

// The about page is not a stack of paragraphs: it is headings with lists under
// them, and flattening it dropped every list on the floor. This keeps the shape
// and the links, and leaves how to set a list to the template.
const inlineOf = (node) => {
	const link = (node.marks ?? []).find((mark) => mark.type === 'link');
	return { text: textOf(node), href: link?.attrs?.href ?? null };
};

const itemsOf = (list) =>
	(list.content ?? [])
		.flatMap((item) => item.content ?? [])
		.flatMap((paragraph) => paragraph.content ?? [])
		.map(inlineOf)
		.filter((part) => part.text.trim());

const richOf = (blocks = []) =>
	blocks
		.filter((block) => block.type === 'rich_text')
		.flatMap((block) => block.data?.doc?.content ?? [])
		.map((node) => {
			if (node.type === 'heading') return { kind: 'heading', text: textOf(node) };
			if (node.type === 'paragraph') return { kind: 'paragraph', text: textOf(node) };
			if (node.type === 'bulletList' || node.type === 'orderedList')
				return { kind: 'list', items: itemsOf(node) };
			return null;
		})
		.filter((node) => node && (node.text?.trim() || node.items?.length));

// What a node is, said outright in `meta.family`. Nodes imported from the React
// site predate that field, so `source_path` — which records where their copy
// came from — stands in for them. New nodes should set family and nothing else:
// source_path describes history, not shape, and leaning on it was why the first
// entries written through the API never appeared.
const familyOf = (node) => {
	const declared = node.meta?.family;
	if (declared === 'note' || declared === 'work' || declared === 'about') return declared;

	const from = node.meta?.source_path ?? '';
	if (from.includes('devlog.entries')) return 'note';
	if (from.includes('projects.items')) return 'work';
	if (from.includes('about.body')) return 'about';
	return null;
};

// The same slug appears under more than one folder. Newest write wins, so a
// correction made in the panel is what shows up.
const newestBySlug = (nodes) => {
	const best = new Map();
	for (const node of nodes) {
		const held = best.get(node.slug);
		if (!held || (node.updated_at ?? '') > (held.updated_at ?? '')) best.set(node.slug, node);
	}
	return [...best.values()];
};

const byOrder = (a, b) => (a.meta?.order ?? 0) - (b.meta?.order ?? 0);

// How much attention a project gets. It is not decoration: it sorts the list,
// so the order of the page is itself the answer.
const PRIORITY = ['focus', 'active', 'side'];
const rankOf = (node) => {
	const at = PRIORITY.indexOf(node.meta?.priority);
	return at === -1 ? PRIORITY.indexOf('active') : at;
};

// The chrome's own words live in an mkt_ui block on the `ui` page. Whatever it
// carries wins; whatever it does not carry falls through to the compiled map,
// so a key nobody has written yet still renders.
const stringsFrom = (nodes) => {
	const ui = nodes.find((node) => node.slug === 'ui' && node.status === 'published');
	const items = (ui?.blocks ?? []).find((block) => block.type === 'mkt_ui')?.data?.items ?? [];
	const written = Object.fromEntries(
		items.filter((item) => item?.key && item?.value).map((item) => [item.key, item.value])
	);
	return { ...DEFAULTS, ...written };
};

const shape = (nodes) => {
	// `kind: 'entry'` is what separates a piece of content from the page that
	// holds it — the section landing pages carry the same source_path as their
	// children and would otherwise list themselves.
	const published = nodes.filter(
		(node) => node.status === 'published' && node.kind === 'entry'
	);

	const notes = newestBySlug(published.filter((n) => familyOf(n) === 'note'))
		.sort((a, b) => (b.meta?.date ?? '').localeCompare(a.meta?.date ?? ''))
		.map((node) => ({
			slug: node.slug,
			title: node.title,
			tag: node.meta?.date ?? '',
			summary: node.meta?.excerpt ?? '',
			figures: node.meta?.figures ?? null,
			body: paragraphsOf(node.blocks)
		}));

	const work = newestBySlug(published.filter((n) => familyOf(n) === 'work'))
		.sort((a, b) => rankOf(a) - rankOf(b) || byOrder(a, b))
		.map((node) => ({
			name: node.title,
			line: node.meta?.excerpt ?? paragraphsOf(node.blocks)[0] ?? '',
			lang: (node.meta?.tags ?? [])[0] ?? '—',
			host: node.meta?.host ?? null,
			owner: node.meta?.owner ?? 'personal',
			priority: PRIORITY.includes(node.meta?.priority) ? node.meta.priority : 'active'
		}));

	// Two groups, because who a thing belongs to is a real distinction and not a
	// tag: the Syrakon stack is the group's work, the rest carries only his name.
	const workGroups = [
		{ key: 'syrakon', items: work.filter((item) => item.owner === 'syrakon') },
		{ key: 'personal', items: work.filter((item) => item.owner !== 'syrakon') }
	].filter((group) => group.items.length);

	const about =
		newestBySlug(
			nodes.filter((node) => node.status === 'published' && familyOf(node) === 'about')
		)[0] ?? null;

	return {
		notes: notes.length ? notes : BAKED_NOTES,
		work: work.length ? work : BAKED_WORK,
		workGroups: workGroups.length
			? workGroups
			: [{ key: 'personal', items: BAKED_WORK }],
		about: about ? { title: about.title, doc: richOf(about.blocks) } : null,
		strings: stringsFrom(nodes),
		live: true
	};
};

const baked = () => ({
	notes: BAKED_NOTES,
	work: BAKED_WORK,
	workGroups: [{ key: 'personal', items: BAKED_WORK }],
	about: null,
	strings: DEFAULTS,
	live: false
});

/** The whole site's content, cached briefly and never allowed to fail. */
export const content = async (fetcher = fetch) => {
	const now = Date.now();
	if (cache.value && now - cache.at < TTL) return cache.value;

	try {
		const response = await fetcher(`${base()}/api/p/${project()}/nodes`, {
			signal: AbortSignal.timeout(TIMEOUT)
		});
		if (!response.ok) throw new Error(`cms ${response.status}`);

		const value = shape((await response.json()).data ?? []);
		cache = { at: now, value };
		return value;
	} catch (error) {
		// Serve a stale copy over no copy, and the bundled copy over nothing — but
		// say so. A wall this quiet hides a broken reader behind a site that still
		// looks fine.
		console.error('[cms] falling back:', error);
		return cache.value ?? baked();
	}
};

export const noteBySlug = async (slug, fetcher) =>
	(await content(fetcher)).notes.find((note) => note.slug === slug) ?? null;
