import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The stylesheet is the source of truth, so the test reads it rather than a
// copy of the values: a token edited in app.css is a token this test sees.
const css = readFileSync(fileURLToPath(new URL('../app.css', import.meta.url)), 'utf8');

// Returns the body of the first block whose selector starts with `needle`,
// counting braces so a nested at-rule cannot end it early.
const blockAfter = (needle) => {
	const at = css.indexOf(needle);
	if (at === -1) throw new Error(`no block for ${needle}`);
	const open = css.indexOf('{', at);
	let depth = 0;
	for (let i = open; i < css.length; i += 1) {
		if (css[i] === '{') depth += 1;
		else if (css[i] === '}') {
			depth -= 1;
			if (depth === 0) return css.slice(open + 1, i);
		}
	}
	throw new Error(`unbalanced block for ${needle}`);
};

const tokens = (block) =>
	Object.fromEntries(
		[...block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()])
	);

const light = tokens(blockAfter(':root {'));
const dark = tokens(blockAfter(":root[data-theme='dark']"));
const systemDark = tokens(blockAfter(":root:not([data-theme='light'])"));

// WCAG relative luminance and contrast, so the numbers in the spec are the
// numbers the test checks.
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const rgb = (hex) => {
	const h = hex.replace('#', '');
	return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const lum = (hex) => {
	const [r, g, b] = rgb(hex);
	return 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(b / 255);
};
const ratio = (a, b) => {
	const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
};

// What a .pane actually does to the ground beneath it: a white wash at some
// alpha. Text inside a pane is read against this, not against --bg.
const washed = (ground, alpha) =>
	`#${rgb(ground)
		.map((c) => Math.round(alpha * 255 + (1 - alpha) * c).toString(16).padStart(2, '0'))
		.join('')}`;

const TEXT = ['--fg', '--dim', '--act', '--rank-focus', '--rank-active', '--rank-side'];

describe('palette', () => {
	it.each(TEXT)('light %s clears 4.5 against the ground', (name) => {
		expect(ratio(light[name], light['--bg'])).toBeGreaterThanOrEqual(4.5);
	});

	it.each(TEXT)('dark %s clears 4.5 against the ground', (name) => {
		expect(ratio(dark[name], dark['--bg'])).toBeGreaterThanOrEqual(4.5);
	});

	it('clears the 3.0 component floor for the signage red', () => {
		expect(ratio(light['--act-lit'], light['--bg'])).toBeGreaterThanOrEqual(3);
		expect(ratio(dark['--act-lit'], dark['--bg'])).toBeGreaterThanOrEqual(3);
	});

	it('keeps text legible on the night pane, which lightens the ground', () => {
		const ground = washed(dark['--bg'], 0.07);
		for (const name of ['--fg', '--dim', '--act', '--rank-active', '--rank-side']) {
			expect(ratio(dark[name], ground), name).toBeGreaterThanOrEqual(4.5);
		}
	});

	it('keeps text legible on the day pane', () => {
		const ground = washed(light['--bg'], 0.55);
		for (const name of TEXT) {
			expect(ratio(light[name], ground), name).toBeGreaterThanOrEqual(4.5);
		}
	});

	it('reads the filled action in both modes', () => {
		expect(ratio(light['--act-ink'], light['--act'])).toBeGreaterThanOrEqual(4.5);
		expect(ratio(dark['--act-ink'], dark['--act'])).toBeGreaterThanOrEqual(4.5);
	});

	it('sets Barlow as the sans and keeps Plex Mono for figures', () => {
		expect(light['--sans']).toContain('Barlow');
		expect(light['--sans']).not.toContain('IBM Plex Sans');
		expect(light['--mono']).toContain('IBM Plex Mono');
	});

	it('defines every token on bare :root, so no mode can leave one undefined', () => {
		for (const name of Object.keys(dark)) expect(light, name).toHaveProperty(name);
	});

	it('keeps the system-dark block and the explicit-dark block identical', () => {
		expect(systemDark).toEqual(dark);
	});
});

describe('material', () => {
	it('falls back to an opaque surface where backdrop-filter is unsupported', () => {
		const fallback = blockAfter('@supports not (backdrop-filter: blur(1px))');
		expect(fallback).toContain('.pane');
		expect(fallback).toContain('var(--surface)');
	});

	it('lights the runner rule in the signage red', () => {
		// Leading newline: the reduced-motion block also holds a `.lit::before`, but
		// only the definition starts a line with it at column zero.
		expect(blockAfter('\n.lit::before {')).toContain('var(--act-lit)');
	});

	it('switches the motion off when the reader asks for less', () => {
		const reduced = blockAfter('@media (prefers-reduced-motion: reduce)');
		expect(reduced).toContain('transition: none');
		expect(reduced).toContain('.lit::before');
	});

	it('keeps glass off the body of a note', () => {
		// Prose draws with rules, never with a panel. A .pane inside it would
		// break the one rule that keeps the skin readable.
		const prose = readFileSync(
			fileURLToPath(new URL('./Prose.svelte', import.meta.url)),
			'utf8'
		);
		// Word-bounded: a bare substring match trips on the word "panel" in a comment.
		expect(prose).not.toMatch(/\bpane\b/);
	});

	it('has no reference left to the retired --link token', () => {
		expect(css).not.toContain('var(--link)');
	});

	it('paints selected text on the text red, not the signage red', () => {
		const selection = blockAfter('::selection');
		expect(selection).toContain('var(--act)');
		expect(selection).not.toContain('var(--act-lit)');
	});

	// The spine rule of the whole skin: red marks what the reader can act on.
	// A heading is not an action and neither is a state, so these two files must
	// not reach for the action colour at all. This rule leaked twice while the
	// skin was being built, both times caught by eye rather than by the suite.
	it.each([
		['../lib/Signal.svelte', 'a heading is not an action'],
		['../routes/[[lang=locale]]/work/+page.svelte', 'a priority is a state, not an action']
	])('keeps the action red out of %s', (where) => {
		const source = readFileSync(fileURLToPath(new URL(where, import.meta.url)), 'utf8');
		expect(source).not.toContain('var(--act');
	});

	it('has retired section-head, which Signal replaced', () => {
		expect(css).not.toContain('.section-head');
	});
});
