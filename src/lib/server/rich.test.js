import { describe, expect, it } from 'vitest';
import { paragraphsOf, richOf } from './rich.js';

const doc = (...content) => [{ type: 'rich_text', data: { doc: { content } } }];

const heading = (text) => ({ type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text }] });
const paragraph = (...content) => ({ type: 'paragraph', content });
const text = (value) => ({ type: 'text', text: value });
const link = (value, href) => ({ type: 'text', text: value, marks: [{ type: 'link', attrs: { href } }] });
const code = (value, language) => ({
	type: 'codeBlock',
	attrs: language ? { language } : {},
	content: [{ type: 'text', text: value }]
});
const list = (...items) => ({
	type: 'bulletList',
	content: items.map((parts) => ({ type: 'listItem', content: [paragraph(...parts)] }))
});

describe('richOf', () => {
	it('keeps a heading apart from a paragraph', () => {
		expect(richOf(doc(heading('Two renderers'), paragraph(text('One window.'))))).toEqual([
			{ kind: 'heading', text: 'Two renderers' },
			{ kind: 'paragraph', text: 'One window.' }
		]);
	});

	it('reads a code block, with its language', () => {
		expect(richOf(doc(code('let x = 1;', 'rust')))).toEqual([
			{ kind: 'code', text: 'let x = 1;', language: 'rust' }
		]);
	});

	it('leaves the language null when the block does not name one', () => {
		expect(richOf(doc(code('cargo test')))).toEqual([
			{ kind: 'code', text: 'cargo test', language: null }
		]);
	});

	it('keeps a code block that is only whitespace-separated lines', () => {
		expect(richOf(doc(code('a\n\nb')))[0].text).toBe('a\n\nb');
	});

	it('keeps list items and their links', () => {
		expect(richOf(doc(list([text('plain')], [link('rumb.net', 'https://rumb.net')])))).toEqual([
			{
				kind: 'list',
				items: [
					{ text: 'plain', href: null },
					{ text: 'rumb.net', href: 'https://rumb.net' }
				]
			}
		]);
	});

	it('drops an empty node rather than rendering a blank line', () => {
		expect(richOf(doc(paragraph(text('   ')), heading('  ')))).toEqual([]);
	});

	it('drops a block that is not rich_text', () => {
		expect(richOf([{ type: 'mkt_ui', data: { items: [] } }])).toEqual([]);
	});

	it('survives a missing block list', () => {
		expect(richOf()).toEqual([]);
	});
});

describe('paragraphsOf', () => {
	it('still flattens to text, for the callers that want a line each', () => {
		expect(paragraphsOf(doc(heading('Head'), paragraph(text('Body'))))).toEqual(['Head', 'Body']);
	});
});
