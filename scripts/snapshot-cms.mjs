// Vuelca el contenido del CMS de svitrio (proyecto `web`) a
// src/lib/server/cms-snapshot.json. La web es estática desde 2026-11-30 y el
// CMS de este inquilino se retira: esto se ejecutó una vez y el JSON es ahora la
// fuente. Para cambiar contenido, se edita el JSON.
//   CMS_URL=http://172.20.0.1:8100 node scripts/snapshot-cms.mjs
import { writeFileSync } from 'node:fs';
import { needsLocalizing, pathOf } from '../src/lib/server/localize.js';

const base = (process.env.CMS_URL ?? 'http://172.20.0.1:8100').replace(/\/+$/, '');
const project = process.env.CMS_PROJECT ?? 'web';
const get = async (path) => {
	const r = await fetch(`${base}/api/p/${project}${path}`);
	if (!r.ok) throw new Error(`${path}: ${r.status}`);
	return r.json();
};

const list = await get('/nodes');
const nodes = list.data ?? [];
const byId = new Map(nodes.map((n) => [n.id, n]));
const byPath = {};
for (const locale of ['es', 'ca']) {
	byPath[locale] = {};
	for (const node of nodes.filter(needsLocalizing)) {
		const p = pathOf(node, byId);
		try {
			// Solo lo que lee localizeNode: el seo trae un json_ld con el logo en
			// base64 (200 KB por nodo) que la web no usa.
			const d = (await get(`/nodes/by-path/${p}?locale=${locale}`)).data ?? {};
			byPath[locale][p] = {
				data: {
					translated: d.translated,
					title: d.title,
					blocks: d.blocks,
					seo: { description: d.seo?.description ?? null }
				}
			};
		} catch (e) {
			console.warn(`sin ${locale} para ${p}: ${e.message}`);
		}
	}
}
const out = new URL('../src/lib/server/cms-snapshot.json', import.meta.url);
writeFileSync(out, JSON.stringify({ taken_at: new Date().toISOString(), nodes, byPath }, null, '\t') + '\n');
console.log(`${nodes.length} nodos; es ${Object.keys(byPath.es).length}, ca ${Object.keys(byPath.ca).length}`);
