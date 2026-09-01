import { describe, expect, it } from 'vitest';
import { redactBody } from './redact.js';

describe('redactBody', () => {
	it('reads a bare string as a paragraph', () => {
		const { blocks, hidden, needs } = redactBody(['One line.'], null);
		expect(blocks).toEqual([{ kind: 'paragraph', parts: ['One line.'] }]);
		expect(hidden).toBe(0);
		expect(needs).toBe(null);
	});

	it('reads the baked `{ parts }` shape as a paragraph too', () => {
		const { blocks } = redactBody([{ parts: ['a', 'b'] }], null);
		expect(blocks).toEqual([{ kind: 'paragraph', parts: ['a', 'b'] }]);
	});

	it('reads a CMS paragraph node', () => {
		const { blocks } = redactBody([{ kind: 'paragraph', text: 'From the CMS.' }], null);
		expect(blocks).toEqual([{ kind: 'paragraph', parts: ['From the CMS.'] }]);
	});

	it('passes a heading through untouched', () => {
		const { blocks } = redactBody([{ kind: 'heading', text: 'Two renderers' }], null);
		expect(blocks).toEqual([{ kind: 'heading', text: 'Two renderers' }]);
	});

	it('passes a list through untouched', () => {
		const node = { kind: 'list', items: [{ text: 'one', href: null }] };
		expect(redactBody([node], null).blocks).toEqual([node]);
	});

	it('passes a code block through untouched', () => {
		const node = { kind: 'code', text: 'cargo test', language: null };
		expect(redactBody([node], null).blocks).toEqual([node]);
	});

	it('still hides a gated passage from a signed-out reader', () => {
		const body = [{ parts: ['before ', { gated: 'secret sauce', role: 'manager' }, ' after'] }];
		const { blocks, hidden, needs } = redactBody(body, null);
		expect(hidden).toBe(1);
		expect(needs).toBe('manager');
		expect(blocks[0].parts[1]).toEqual({ redacted: 12, role: 'manager' });
		expect(JSON.stringify(blocks)).not.toContain('secret sauce');
	});

	it('opens a gated passage for a reader on a high enough rung', () => {
		const body = [{ parts: [{ gated: 'secret sauce', role: 'manager' }] }];
		const { blocks, hidden } = redactBody(body, 'admin');
		expect(blocks[0].parts).toEqual(['secret sauce']);
		expect(hidden).toBe(0);
	});

	it('gates a passage inside a CMS paragraph node as well', () => {
		const body = [{ kind: 'paragraph', parts: ['a ', { gated: 'x', role: 'developer' }] }];
		const { hidden, blocks } = redactBody(body, null);
		expect(hidden).toBe(1);
		expect(blocks[0].kind).toBe('paragraph');
	});

	it('never lets a code block leak a gated passage by passing it through', () => {
		const body = [{ kind: 'code', parts: [{ gated: 'KEY=1', role: 'admin' }] }];
		const { blocks, hidden } = redactBody(body, null);
		expect(hidden).toBe(1);
		expect(JSON.stringify(blocks)).not.toContain('KEY=1');
	});
});
