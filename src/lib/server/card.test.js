import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HEIGHT, WIDTH, cardHash, cardHtml, cardPath } from './card.js';
import CARDS from './note-cards.json';
import { content } from './cms.js';
import { LOCALES } from '$lib/locale.js';
import { SITE_CARD } from '$lib/share.js';

describe('note cards', () => {
	it.each(LOCALES)('has an up to date card for every note in %s (run `pnpm cards`)', async (locale) => {
		const { notes } = await content(fetch, locale);
		expect(notes.length).toBeGreaterThan(0);
		for (const note of notes) {
			const key = `${locale}/${note.slug}`;
			expect(CARDS[key], key).toBe(cardHash(note));
			const png = readFileSync(`static/og/${key}.png`);
			expect([png.readUInt32BE(16), png.readUInt32BE(20)], key).toEqual([WIDTH, HEIGHT]);
		}
	});

	it('changes address when the title does, and falls back to the site card', () => {
		expect(cardPath('a', 'es', { 'es/a': 'abc' })).toBe('/og/es/a.png?v=abc');
		expect(cardPath('a', 'en', { 'es/a': 'abc' })).toBe(SITE_CARD);
		const note = { title: 'One', tag: '2026-01-01', lang: 'en' };
		expect(cardHash(note)).not.toBe(cardHash({ ...note, title: 'Two' }));
	});

	it('escapes the title', () => {
		expect(cardHtml({ title: '<b> & co', tag: '', lang: 'en' })).toContain('&lt;b&gt; &amp; co');
	});
});
