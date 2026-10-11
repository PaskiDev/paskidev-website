// Appends every DEFAULTS key the CMS `ui` block does not carry yet, in English,
// at the END of the items list. Appending matters: translations are keyed by
// position (items[N].value), so inserting would shift every existing one.
import { readFileSync } from 'node:fs';
import { DEFAULTS } from '../../src/lib/strings.js';

const env = Object.fromEntries(
	readFileSync(`${process.env.HOME}/repo/secrets/svitrio/api-paskidev.env`, 'utf8')
		.split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)])
);
const API = 'http://172.20.0.1:8100/admin/p/web/nodes';
const H = { Authorization: `Bearer ${env.SVITRIO_PASKIDEV_API_OPERATOR}`, 'Content-Type': 'application/json' };
const UI_ID = '01KYA52GCEJNZ66GH7YCAWWSWH';

const node = (await (await fetch(`${API}/${UI_ID}`, { headers: H })).json()).data;
const block = node.blocks.find((b) => b.type === 'mkt_ui');
const items = block.data.items ?? [];
const have = new Set(items.map((i) => i.key));
const missing = Object.entries(DEFAULTS).filter(([k]) => !have.has(k)).map(([key, value]) => ({ key, value }));
if (!missing.length) { console.log('ui: nothing to add'); process.exit(0); }

block.data.items = [...items, ...missing];
const res = await fetch(`${API}/${UI_ID}`, { method: 'PATCH', headers: H, body: JSON.stringify({ blocks: node.blocks }) });
if (!res.ok) throw new Error(`patch ui: ${res.status} ${await res.text()}`);
console.log(`ui: appended ${missing.length} key(s):`, missing.map((m) => m.key).join(', '));
