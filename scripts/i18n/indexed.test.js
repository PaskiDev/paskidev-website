import { expect, test } from 'vitest';
import { indexedStrings } from './indexed.js';

test('maps key->text to positional paths, every item, never collapsed', () => {
	const items = [{ key: 'a', value: 'A' }, { key: 'b', value: 'B' }, { key: 'c', value: 'C' }];
	expect(indexedStrings(items, { c: 'ce', a: 'a!' })).toEqual({
		'items[0].value': 'a!',
		'items[2].value': 'ce'
	});
});

test('a translated key the block does not carry is an error, not a silent drop', () => {
	expect(() => indexedStrings([{ key: 'a', value: 'A' }], { zz: 'x' })).toThrow(/zz/);
});
