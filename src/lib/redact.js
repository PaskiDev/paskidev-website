import { roleAtLeast } from './roles.js';

// Redaction has to happen on the server, and it has to remove the text rather
// than cover it. A black bar drawn over real characters is theatre: the words
// are still in the HTML, one View Source away.
//
// What crosses the wire for a hidden passage is a length, and not even the real
// one — it is rounded so the bar looks plausible without disclosing exactly how
// long the sentence was.
const BUCKET = 4;
const bucketed = (text) => Math.max(BUCKET, Math.ceil(text.length / BUCKET) * BUCKET);

// A body arrives in one of two vocabularies. The copy baked into the bundle
// predates sections and speaks in bare strings and `{ parts }`; the CMS speaks
// in nodes with a `kind`. Both are normalised to a node here so the template
// only ever sees one shape — and so a broken CMS read, which falls back to the
// baked copy, still renders.
const asNode = (block) => {
	if (typeof block === 'string') return { kind: 'paragraph', parts: [block] };
	if (block.kind) return block;
	return { kind: 'paragraph', parts: block.parts ?? [] };
};

/**
 * Walk a body and drop every passage the reader has not earned.
 *
 * A block is either a plain string (public), `{ parts: [...] }`, or a node
 * `{ kind, ... }` from the CMS, where a part is a string or `{ gated, role }`.
 * Any node carrying `parts` is walked whatever its kind — passing an unknown
 * kind through untouched is how a gated passage would escape.
 *
 * @returns {{ blocks: Array, hidden: number, needs: string|null }}
 */
export const redactBody = (body, readerRole) => {
	let hidden = 0;
	let needs = null;

	const blocks = (body ?? []).map(asNode).map((node) => {
		if (node.kind === 'paragraph' && !node.parts) return { kind: 'paragraph', parts: [node.text] };
		if (!node.parts) return node;

		const parts = node.parts.map((part) => {
			if (typeof part === 'string') return part;

			const want = part.role ?? 'developer';
			if (readerRole && roleAtLeast(readerRole, want)) return part.gated;

			hidden += 1;
			// The lowest rung that would have opened something is the one worth
			// naming at the foot of the page.
			if (!needs || roleAtLeast(needs, want)) needs = want;
			return { redacted: bucketed(part.gated), role: want };
		});

		return { ...node, parts };
	});

	return { blocks, hidden, needs };
};
