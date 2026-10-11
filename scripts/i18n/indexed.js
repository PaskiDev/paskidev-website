// mkt_ui translations are keyed by position. The collapsed path the editor
// advertises (`items[].value`) is stored but never served, so only indexed
// paths are written.
export const indexedStrings = (items, translated) => {
	const at = new Map(items.map((item, i) => [item.key, i]));
	const out = {};
	for (const [key, text] of Object.entries(translated)) {
		if (!at.has(key)) throw new Error(`ui block has no key ${key}; run sync-ui-keys first`);
		out[`items[${at.get(key)}].value`] = text;
	}
	return out;
};
