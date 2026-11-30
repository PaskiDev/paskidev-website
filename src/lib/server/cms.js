import SNAPSHOT from './cms-snapshot.json';
import { NOTES as BAKED_NOTES, WORK as BAKED_WORK } from '$lib/content.js';
import { DEFAULTS } from '$lib/strings.js';
import { familyOf, localizeNode, needsLocalizing, pathOf } from './localize.js';
import { paragraphsOf, readingTime, richOf } from './rich.js';

// Content comes from the svitrio CMS of this tenant. Two rules shape everything
// below:
//
//  1. The CMS must never be able to take the site down. Every read has a
//     timeout and a fallback to the copy baked into the bundle.
//  2. The public Delivery API serves everything *published*, of every project.
//     So nothing gated may ever be published — gated copy stays in `draft` and
//     is read with the Admin API instead. Nothing here reads drafts yet.
//
// Desde 2026-11-30 la web es estática y el CMS de este inquilino se retira: las
// respuestas del CMS salen de cms-snapshot.json (scripts/snapshot-cms.mjs), con
// la misma forma que daba la Delivery API, así que el resto de este fichero no
// cambia.
const base = () => '';
const project = () => 'web';
const snapshotFetch = async (url) => {
	const at = url.match(/\/nodes\/by-path\/(.+)\?locale=(\w+)$/);
	const body = at ? SNAPSHOT.byPath[at[2]]?.[at[1]] : url.endsWith('/nodes') ? { data: SNAPSHOT.nodes } : null;
	return body
		? { ok: true, json: async () => body }
		: { ok: false, status: 404, json: async () => ({}) };
};

const TTL = 30_000;
const TIMEOUT = 2_000;

const inflight = new Map(); // locale -> Promise of the fetch in progress
const caches = new Map(); // locale -> { at, value }

const localized = async (fetcher, nodes, locale) => {
	if (locale === 'en') return nodes.map((node) => localizeNode(node, null, 'en'));
	const byId = new Map(nodes.map((node) => [node.id, node]));
	return Promise.all(
		nodes.map(async (node) => {
			if (!needsLocalizing(node)) return node;
			try {
				const url = `${base()}/api/p/${project()}/nodes/by-path/${pathOf(node, byId)}?locale=${locale}`;
				const response = await fetcher(url, { signal: AbortSignal.timeout(TIMEOUT) });
				if (!response.ok) return localizeNode(node, null, locale);
				const body = await response.json();
				return localizeNode(node, body.data ?? body, locale);
			} catch {
				return localizeNode(node, null, locale);
			}
		})
	);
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

// The baked copy is a fallback for a dead CMS, so it has to carry every field
// the templates read — a fallback that renders half a page is not one.
const withReadtime = (notes) =>
	notes.map((note) => ({ ...note, readtime: readingTime(note.body), lang: 'en' }));

// `lang` on a work item is the locale of its copy; the programming language it
// is written in is `tech`.
const bakedWork = () => BAKED_WORK.map(({ lang, ...x }) => ({ ...x, tech: lang, lang: 'en' }));

const shape = (nodes) => {
	// `kind: 'entry'` is what separates a piece of content from the page that
	// holds it — the section landing pages carry the same source_path as their
	// children and would otherwise list themselves.
	const published = nodes.filter(
		(node) => node.status === 'published' && node.kind === 'entry'
	);

	const notes = newestBySlug(published.filter((n) => familyOf(n) === 'note'))
		.sort((a, b) => (b.meta?.date ?? '').localeCompare(a.meta?.date ?? ''))
		.map((node) => {
			// Notes keep their shape — headings, lists and code — so a long piece
			// reads as sections rather than one flat ribbon of prose.
			const body = richOf(node.blocks);
			return {
				slug: node.slug,
				lang: node.lang ?? 'en',
				title: node.title,
				tag: node.meta?.date ?? '',
				summary: node.meta?.excerpt ?? '',
				figures: node.meta?.figures ?? null,
				body,
				readtime: readingTime(body)
			};
		});

	const work = newestBySlug(published.filter((n) => familyOf(n) === 'work'))
		.sort((a, b) => rankOf(a) - rankOf(b) || byOrder(a, b))
		.map((node) => ({
			name: node.title,
			line: node.meta?.excerpt ?? paragraphsOf(node.blocks)[0] ?? '',
			lang: node.lang ?? 'en',
			tech: (node.meta?.tags ?? [])[0] ?? '—',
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
		notes: notes.length ? notes : withReadtime(BAKED_NOTES),
		work: work.length ? work : bakedWork(),
		workGroups: workGroups.length
			? workGroups
			: [{ key: 'personal', items: bakedWork() }],
		about: about ? { title: about.title, doc: richOf(about.blocks), lang: about.lang ?? 'en' } : null,
		strings: stringsFrom(nodes),
		live: true
	};
};

const baked = () => ({
	notes: withReadtime(BAKED_NOTES),
	work: bakedWork(),
	workGroups: [{ key: 'personal', items: bakedWork() }],
	about: null,
	strings: DEFAULTS,
	live: false
});

/** The whole site's content, cached briefly and never allowed to fail. */
export const content = (_fetcher = fetch, locale = 'en') => {
	const fetcher = snapshotFetch;
	const held = caches.get(locale);
	if (held && Date.now() - held.at < TTL) return Promise.resolve(held.value);

	// Concurrent misses (layout + page) share one fetch per locale.
	let pending = inflight.get(locale);
	if (!pending) {
		pending = load(fetcher, locale, held).finally(() => inflight.delete(locale));
		inflight.set(locale, pending);
	}
	return pending;
};

/**
 * @param {typeof fetch} fetcher
 * @param {string} locale
 * @param {{ at: number, value: any } | undefined} held
 */
const load = async (fetcher, locale, held) => {
	const now = Date.now();
	try {
		const response = await fetcher(`${base()}/api/p/${project()}/nodes`, {
			signal: AbortSignal.timeout(TIMEOUT)
		});
		if (!response.ok) throw new Error(`cms ${response.status}`);

		const nodes = await localized(fetcher, (await response.json()).data ?? [], locale);
		const value = shape(nodes);
		caches.set(locale, { at: now, value });
		return value;
	} catch (error) {
		// Serve a stale copy over no copy, and the bundled copy over nothing — but
		// say so. A wall this quiet hides a broken reader behind a site that still
		// looks fine.
		console.error('[cms] falling back:', error);
		return held?.value ?? baked();
	}
};

export const noteBySlug = async (slug, fetcher, locale = 'en') =>
	(await content(fetcher, locale)).notes.find((note) => note.slug === slug) ?? null;
