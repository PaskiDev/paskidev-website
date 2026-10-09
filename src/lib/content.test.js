import { describe, expect, it } from 'vitest';
import { NOTES, WORK } from './content.js';
import { DEFAULTS } from './strings.js';

// The CMS is allowed to be down. When it is, these are the objects the
// templates render, so they have to carry every field the templates read.
describe('baked content', () => {
	it('gives every work item a priority from the known vocabulary', () => {
		for (const item of WORK) {
			expect(['focus', 'active', 'side'], item.name).toContain(item.priority);
		}
	});

	it('has a string for every priority it uses, so no raw key can reach a page', () => {
		for (const item of WORK) {
			expect(DEFAULTS, item.name).toHaveProperty(`work.priority.${item.priority}`);
		}
	});

	it('carries at least one focus item, so the front page is never empty', () => {
		expect(WORK.some((item) => item.priority === 'focus')).toBe(true);
	});

	it('names the link to the full table', () => {
		expect(DEFAULTS).toHaveProperty('work.all');
	});

	it('gives every note the fields a list row reads', () => {
		expect(NOTES.length).toBeGreaterThan(0);
		for (const note of NOTES) {
			expect(note.slug, note.title).toBeTruthy();
			expect(note).toHaveProperty('summary');
			expect(note).toHaveProperty('figures');
		}
	});
});
