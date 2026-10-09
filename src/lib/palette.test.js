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
