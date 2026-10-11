import { describe, expect, test } from 'vitest';
import { localizeNode, needsLocalizing, pathOf } from './localize.js';

const devlog = { id: 'd', parent_id: null, slug: 'devlog' };
const note = {
	id: 'n',
	parent_id: 'd',
	slug: 'four-projects',
	title: 'Four projects',
	status: 'published',
	kind: 'entry',
	blocks: [{ id: 'b', type: 'rich_text', data: { doc: { type: 'doc', content: [] } } }],
	meta: { family: 'note', excerpt: 'English excerpt', date: '2026-10-11' }
};

describe('pathOf', () => {
	test('joins the slugs from the root', () => {
		const byId = new Map([['d', devlog], ['n', note]]);
		expect(pathOf(note, byId)).toBe('devlog/four-projects');
		expect(pathOf(devlog, byId)).toBe('devlog');
	});
});

describe('needsLocalizing', () => {
	test('published notes, work, about and the ui page', () => {
		expect(needsLocalizing(note)).toBe(true);
		expect(needsLocalizing({ ...note, meta: { family: 'work' } })).toBe(true);
		expect(needsLocalizing({ ...note, meta: { family: 'about' } })).toBe(true);
		expect(needsLocalizing({ slug: 'ui', status: 'published', meta: {} })).toBe(true);
		expect(needsLocalizing({ ...note, status: 'draft' })).toBe(false);
		expect(needsLocalizing({ slug: 'devlog', status: 'published', meta: {} })).toBe(false);
	});

	test('old imported nodes are recognised by source_path', () => {
		expect(needsLocalizing({ status: 'published', slug: 'x', meta: { source_path: 'devlog.entries.3' } })).toBe(true);
	});
});

describe('localizeNode', () => {
	const loc = {
		translated: true,
		title: 'Cuatro proyectos',
		seo: { description: 'Resumen en castellano' },
		blocks: [{ id: 'b', type: 'rich_text', data: { doc: { type: 'doc', content: [{ type: 'paragraph' }] } } }]
	};

	test('a translated node takes title, excerpt and blocks, keeps the rest of meta', () => {
		const out = localizeNode(note, loc, 'es');
		expect(out.title).toBe('Cuatro proyectos');
		expect(out.meta.excerpt).toBe('Resumen en castellano');
		expect(out.meta.date).toBe('2026-10-11');
		expect(out.blocks).toBe(loc.blocks);
		expect(out.lang).toBe('es');
	});

	test('an untranslated node stays English and says so', () => {
		const out = localizeNode(note, { ...loc, translated: false }, 'es');
		expect(out.title).toBe('Four projects');
		expect(out.meta.excerpt).toBe('English excerpt');
		expect(out.lang).toBe('en');
	});

	test('a failed or timed-out call stays English', () => {
		const out = localizeNode(note, null, 'ca');
		expect(out.title).toBe('Four projects');
		expect(out.lang).toBe('en');
	});

	test('a translation without a description keeps the English excerpt', () => {
		const out = localizeNode(note, { ...loc, seo: {} }, 'es');
		expect(out.meta.excerpt).toBe('English excerpt');
	});

	test('English input is returned as English', () => {
		expect(localizeNode(note, null, 'en').lang).toBe('en');
	});

	test('does not mutate the cached listing node', () => {
		localizeNode(note, loc, 'es');
		expect(note.title).toBe('Four projects');
		expect(note.meta.excerpt).toBe('English excerpt');
	});
});
