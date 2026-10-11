// node scripts/i18n/push.mjs <locale> — writes every draft in
// .superpowers/i18n/<locale>/ to the CMS, then reads each one back from the
// PUBLIC Delivery API and fails if it is not served translated.
import { readFileSync, readdirSync } from 'node:fs';
import { indexedStrings } from './indexed.js';

const locale = process.argv[2];
if (!['es', 'ca'].includes(locale)) throw new Error('usage: push.mjs es|ca');

const env = Object.fromEntries(
	readFileSync(`${process.env.HOME}/repo/secrets/svitrio/api-paskidev.env`, 'utf8')
		.split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)])
);
const BASE = 'http://172.20.0.1:8100';
const H = { Authorization: `Bearer ${env.SVITRIO_PASKIDEV_API_OPERATOR}`, 'Content-Type': 'application/json' };
const T = `${BASE}/admin/p/web/translations/nodes`;
const put = async (url, body) => {
	const res = await fetch(url, { method: 'PUT', headers: H, body: JSON.stringify(body) });
	if (!res.ok) throw new Error(`PUT ${url}: ${res.status} ${await res.text()}`);
};

const dir = `.superpowers/i18n/${locale}`;
let failed = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
	const draft = JSON.parse(readFileSync(`${dir}/${file}`, 'utf8'));
	const meta = { title: draft.title };
	if (draft.description) meta.seo = { description: draft.description };
	await put(`${T}/${draft.node_id}/${locale}/meta`, meta);

	// Each PUT replaces that block's whole override map, so a draft always
	// carries the complete translation of the block, never a delta.
	for (const [blockId, data] of Object.entries(draft.blocks ?? {})) {
		await put(`${T}/${draft.node_id}/${locale}/blocks/${blockId}`, { data });
	}
	if (draft.strings) {
		const nodeRes = await fetch(`${BASE}/admin/p/web/nodes/${draft.node_id}`, { headers: H });
		if (!nodeRes.ok) throw new Error(`GET node ${draft.node_id}: ${nodeRes.status} ${await nodeRes.text()}`);
		const node = (await nodeRes.json()).data;
		const block = node.blocks.find((b) => b.type === 'mkt_ui');
		await put(`${T}/${draft.node_id}/${locale}/blocks/${block.id}`, { data: indexedStrings(block.data.items, draft.strings) });
	}

	const served = await (await fetch(`${BASE}/api/p/web/nodes/by-path/${draft.path}?locale=${locale}`)).json();
	const d = served.data ?? served;
	const ok = d.translated && d.title === draft.title;
	if (!ok) failed++;
	console.log(`${ok ? 'ok  ' : 'FAIL'} ${draft.path} -> ${d.title}`);
}
if (failed) { console.error(`${failed} draft(s) not served translated`); process.exit(1); }
