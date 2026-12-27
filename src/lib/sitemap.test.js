import { expect, test } from 'vitest';
import { sitemap } from './sitemap.js';

const xml = sitemap(['gate'], 'https://paski.dev');
const locs = [...xml.matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]);

test('lists every page and note once per language', () => {
	expect(locs).toHaveLength(15);
	expect(new Set(locs).size).toBe(15);
	expect(locs).toContain('https://paski.dev/');
	expect(locs).toContain('https://paski.dev/es');
	expect(locs).toContain('https://paski.dev/ca/notes/gate');
});

test('leaves the social card source out', () => {
	expect(locs.some((loc) => loc.endsWith('/og'))).toBe(false);
});

test('each entry declares the three languages and x-default', () => {
	expect(xml.match(/<xhtml:link /g)).toHaveLength(15 * 4);
});
