// TipTap documents, turned into the flat shapes the templates render.
//
// Nothing here imports SvelteKit or the environment: these are pure transforms
// over the CMS payload, which is what makes them testable on their own.

const textOf = (node) => {
	if (typeof node?.text === 'string') return node.text;
	if (!Array.isArray(node?.content)) return '';
	return node.content.map(textOf).join('');
};

/** Every top-level paragraph and heading, as one line each. */
export const paragraphsOf = (blocks = []) =>
	blocks
		.filter((block) => block.type === 'rich_text')
		.flatMap((block) => block.data?.doc?.content ?? [])
		.filter((node) => node.type === 'paragraph' || node.type === 'heading')
		.map(textOf)
		.map((line) => line.trim())
		.filter(Boolean);

const inlineOf = (node) => {
	const link = (node.marks ?? []).find((mark) => mark.type === 'link');
	return { text: textOf(node), href: link?.attrs?.href ?? null };
};

const itemsOf = (list) =>
	(list.content ?? [])
		.flatMap((item) => item.content ?? [])
		.flatMap((paragraph) => paragraph.content ?? [])
		.map(inlineOf)
		.filter((part) => part.text.trim());

// A code block keeps its own whitespace — trimming the ends is fine, trimming
// the middle would reflow the listing.
const codeOf = (node) => ({
	kind: 'code',
	text: textOf(node).replace(/^\n+|\s+$/g, ''),
	language: node.attrs?.language ?? null
});

/** The document with its shape kept: headings, paragraphs, lists and code. */
export const richOf = (blocks = []) =>
	blocks
		.filter((block) => block.type === 'rich_text')
		.flatMap((block) => block.data?.doc?.content ?? [])
		.map((node) => {
			if (node.type === 'heading') return { kind: 'heading', text: textOf(node).trim() };
			if (node.type === 'paragraph') return { kind: 'paragraph', text: textOf(node).trim() };
			if (node.type === 'codeBlock' || node.type === 'code_block') return codeOf(node);
			if (node.type === 'bulletList' || node.type === 'orderedList')
				return { kind: 'list', items: itemsOf(node) };
			return null;
		})
		.filter((node) => node && (node.text?.trim() || node.items?.length));
