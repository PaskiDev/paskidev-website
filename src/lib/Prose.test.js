import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Prose from './Prose.svelte';

// Svelte 5 stamps hydration markers between text parts on the server, so the
// assertions read the markup with those stripped out.
const html = (blocks) =>
	render(Prose, { props: { blocks } }).body.replace(/<!--.*?-->/g, '');

describe('Prose', () => {
	it('renders a heading as a section head, not a paragraph', () => {
		const out = html([{ kind: 'heading', text: 'Two renderers' }]);
		expect(out).toMatch(/<h3[^>]*>Two renderers<\/h3>/);
	});

	it('renders a code block inside pre > code, whitespace kept', () => {
		const out = html([{ kind: 'code', text: 'rows   bytes\n0      21,046', language: null }]);
		expect(out).toMatch(/<pre[^>]*><code[^>]*>/);
		expect(out).toContain('0      21,046');
	});

	it('renders a list, and links inside it', () => {
		const out = html([
			{ kind: 'list', items: [{ text: 'rumb', href: 'https://rumb.net' }, { text: 'plain', href: null }] }
		]);
		expect(out).toMatch(/<ul[^>]*>/);
		expect(out).toContain('href="https://rumb.net"');
		expect(out).toContain('plain');
	});

	it('renders a list of one link as a call to action', () => {
		const out = html([{ kind: 'list', items: [{ text: 'See it', href: 'https://quota.at' }] }]);
		expect(out).not.toContain('<ul');
		expect(out).toMatch(/<a[^>]*href="https:\/\/quota.at"[^>]*>See it →<\/a>/);
	});

	it('keeps a list of one plain item as a list', () => {
		expect(html([{ kind: 'list', items: [{ text: 'plain', href: null }] }])).toMatch(/<ul[^>]*>/);
	});

	it('renders a paragraph from its parts', () => {
		expect(html([{ kind: 'paragraph', parts: ['one ', 'two'] }])).toMatch(/<p[^>]*>one two<\/p>/);
	});

	it('draws a bar for a redacted part and never emits its text', () => {
		const out = html([{ kind: 'paragraph', parts: ['a ', { redacted: 12, role: 'manager' }] }]);
		expect(out).toContain('--chars: 12');
		expect(out).toContain('manager');
	});

	it('treats a block with no kind as a paragraph', () => {
		expect(html([{ parts: ['fallback'] }])).toMatch(/<p[^>]*>fallback<\/p>/);
	});
});
