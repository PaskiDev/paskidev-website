import { describe, expect, test } from 'vitest';
import { alternates, href, isPrefixed, OG_LOCALE, splitPath } from './locale.js';

describe('locale', () => {
	test('only es and ca are prefixes', () => {
		expect(isPrefixed('es')).toBe(true);
		expect(isPrefixed('ca')).toBe(true);
		expect(isPrefixed('en')).toBe(false);
		expect(isPrefixed('esp')).toBe(false);
	});

	test('splitPath reads a leading locale segment and nothing else', () => {
		expect(splitPath('/')).toEqual({ locale: 'en', rest: '/' });
		expect(splitPath('/notes/x')).toEqual({ locale: 'en', rest: '/notes/x' });
		expect(splitPath('/es')).toEqual({ locale: 'es', rest: '/' });
		expect(splitPath('/es/')).toEqual({ locale: 'es', rest: '/' });
		expect(splitPath('/ca/notes/x')).toEqual({ locale: 'ca', rest: '/notes/x' });
		expect(splitPath('/escape')).toEqual({ locale: 'en', rest: '/escape' });
		expect(splitPath('/en/notes')).toEqual({ locale: 'en', rest: '/en/notes' });
	});

	test('href never adds a prefix for English or a trailing slash for the root', () => {
		expect(href('/', 'en')).toBe('/');
		expect(href('/notes', 'en')).toBe('/notes');
		expect(href('/', 'es')).toBe('/es');
		expect(href('/notes/x', 'ca')).toBe('/ca/notes/x');
	});

	test('alternates lists the three languages and x-default', () => {
		expect(alternates('/work', 'https://paski.dev')).toEqual([
			{ hreflang: 'en', href: 'https://paski.dev/work' },
			{ hreflang: 'es', href: 'https://paski.dev/es/work' },
			{ hreflang: 'ca', href: 'https://paski.dev/ca/work' },
			{ hreflang: 'x-default', href: 'https://paski.dev/work' }
		]);
	});

	test('og locales', () => {
		expect(OG_LOCALE).toEqual({ en: 'en_GB', es: 'es_ES', ca: 'ca_ES' });
	});
});
