import { describe, expect, it } from 'vitest';
import { FEDIVERSE, X_HANDLE, jsonLdTag, noteJsonLd } from './share.js';
import { SOCIAL } from './social.js';

const note = { slug: 'a-note', lang: 'es', title: 'Una nota', summary: 'De qué va', tag: '2026-11-25' };
const profile = (name) => SOCIAL.find((entry) => entry.name === name).href;

describe('share', () => {
	it('credits the same accounts the footer links', () => {
		const [, user, host] = FEDIVERSE.split('@');
		expect(profile('Mastodon')).toBe(`https://${host}/@${user}`);
		expect(profile('X')).toBe(`https://x.com/${X_HANDLE.slice(1)}`);
	});

	it('describes a note under its own localized address', () => {
		const ld = noteJsonLd(note, 'https://paski.dev', 'es');
		expect(ld.url).toBe('https://paski.dev/es/notes/a-note');
		expect(ld).toMatchObject({ headline: 'Una nota', datePublished: '2026-11-25', inLanguage: 'es' });
		expect(ld.author.sameAs).toHaveLength(SOCIAL.length);
	});

	it('leaves the date out when a note has none', () => {
		expect(noteJsonLd({ ...note, tag: '' }, 'https://paski.dev', 'en')).not.toHaveProperty('datePublished');
	});

	it('cannot be closed early by the text of a note', () => {
		const tag = jsonLdTag({ headline: '</script><b>' });
		expect(tag.match(/<\/script>/g)).toHaveLength(1);
		expect(JSON.parse(tag.replace(/^<script[^>]*>|<\/script>$/g, '')).headline).toBe('</script><b>');
	});
});
