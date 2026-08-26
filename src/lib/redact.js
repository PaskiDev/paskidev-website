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

/**
 * Walk a body and drop every passage the reader has not earned.
 *
 * A block is either a plain string (public) or `{ parts: [...] }`, where a part
 * is a string or `{ gated, role }`.
 *
 * @returns {{ blocks: Array, hidden: number, needs: string|null }}
 */
export const redactBody = (body, readerRole) => {
	let hidden = 0;
	let needs = null;

	const blocks = body.map((block) => {
		if (typeof block === 'string') return { parts: [block] };

		const parts = block.parts.map((part) => {
			if (typeof part === 'string') return part;

			const want = part.role ?? 'developer';
			if (readerRole && roleAtLeast(readerRole, want)) return part.gated;

			hidden += 1;
			// The lowest rung that would have opened something is the one worth
			// naming at the foot of the page.
			if (!needs || roleAtLeast(needs, want)) needs = want;
			return { redacted: bucketed(part.gated), role: want };
		});

		return { parts };
	});

	return { blocks, hidden, needs };
};
