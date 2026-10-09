import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Signal from './Signal.svelte';

// Svelte 5 stamps hydration markers between text parts on the server, so the
// assertions read the markup with those stripped out.
const html = (props) => render(Signal, { props }).body.replace(/<!--.*?-->/g, '');

describe('Signal', () => {
	it('renders the label in an h2 by default', () => {
		const out = html({ label: 'Notes' });
		expect(out).toMatch(/<h2[^>]*>/);
		expect(out).toContain('Notes');
	});

	it('takes another tag, so a group heading does not break heading order', () => {
		expect(html({ label: 'With Syrakon', tag: 'h3' })).toMatch(/<h3[^>]*>/);
	});

	it('states its level on the element, so CSS can size the two differently', () => {
		expect(html({ label: 'With Syrakon', tag: 'h3', level: 'secondary' })).toContain(
			'data-level="secondary"'
		);
		expect(html({ label: 'Notes' })).toContain('data-level="primary"');
	});

	it('hides the signage mark from a screen reader', () => {
		expect(html({ label: 'Work' })).toContain('aria-hidden="true"');
	});
});
