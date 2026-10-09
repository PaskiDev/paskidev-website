import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import NoteRow from './NoteRow.svelte';

const strings = { 'notes.readtime': 'min read' };

const html = (note, extra = {}) =>
	render(NoteRow, { props: { note, strings, ...extra } }).body.replace(/<!--.*?-->/g, '');

const full = {
	slug: 'a-commit-costs-25-kb',
	title: 'A commit costs 25 KB, not a row',
	summary: 'The unit that costs is the commit.',
	figures: '25 KB / commit',
	tag: 'arkeion',
	readtime: 4
};

describe('NoteRow', () => {
	it('links the title to the note', () => {
		const out = html(full);
		expect(out).toContain('href="/notes/a-commit-costs-25-kb"');
		expect(out).toContain('A commit costs 25 KB, not a row');
	});

	it('marks the row as something you can act on', () => {
		expect(html(full)).toMatch(/class="[^"]*\blit\b/);
	});

	it('draws the figures line when there is one', () => {
		expect(html(full)).toContain('25 KB / commit');
	});

	it('draws no figures line when figures is null', () => {
		const out = html({ ...full, figures: null });
		expect(out).not.toMatch(/class="[^"]*\bfigures\b/);
	});

	it('joins the tag and the reading time with one separator', () => {
		expect(html(full)).toContain('arkeion · 4 min read');
	});

	it('draws the tag alone when there is no reading time', () => {
		const out = html({ ...full, readtime: null });
		expect(out).toContain('arkeion');
		expect(out).not.toContain('·');
	});

	it('draws no meta line at all when there is neither', () => {
		const out = html({ ...full, tag: '', readtime: null });
		expect(out).not.toMatch(/class="[^"]*\bmeta\b/);
	});

	it('zero-pads the count when it is given one, and omits it otherwise', () => {
		expect(html(full, { index: 2 })).toContain('02');
		expect(html(full)).not.toMatch(/class="[^"]*\bcount\b/);
	});

	it('wears glass only when asked', () => {
		expect(html(full, { glass: true })).toMatch(/class="[^"]*\bpane\b/);
		expect(html(full)).not.toMatch(/class="[^"]*\bpane\b/);
	});
});
