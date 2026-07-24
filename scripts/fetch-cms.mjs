/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Pulls the site's English copy from the svitrio CMS (tenant paskidev,
 * project "web") and regenerates the committed snapshot:
 *   - src/i18n/en.js          (canonical EN strings, consumed by i18next)
 *   - src/seo/en.generated.js (EN SEO catalog pieces, consumed by catalog.js)
 *
 * The snapshot is the instant-load fallback; src/cms/live.js overlays the
 * same data in realtime in the browser, and server.js does so for SEO.
 * Runs as part of prebuild. If the CMS is unreachable the script warns and
 * exits 0, leaving the committed snapshot in place so builds never break.
 */

import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { transformNodes } from '../src/cms/transform.js'

const API = process.env.SVITRIO_DELIVERY_API ?? 'https://paskidev-api.svitrio.com'
const PROJECT = 'web'
const ROOT = join(import.meta.dir, '..')

const res = await fetch(`${API}/api/p/${PROJECT}/nodes`)
if (!res.ok) {
  console.warn(`[fetch-cms] ${API} answered ${res.status} — keeping committed snapshot`)
  process.exit(0)
}
const { data: nodes } = await res.json()
const result = transformNodes(nodes)
if (!result) {
  console.warn('[fetch-cms] root nodes missing in CMS — keeping committed snapshot')
  process.exit(0)
}
const { en, seo } = result

const header = (what) => `/**
 * GENERATED FILE — do not edit by hand.
 * ${what} pulled from the svitrio CMS (${API}, project "${PROJECT}").
 * Regenerate with: bun scripts/fetch-cms.mjs
 */
`
writeFileSync(join(ROOT, 'src/i18n/en.js'),
  header('Canonical English copy') + `export const en = ${JSON.stringify(en, null, 2)}\n`)
writeFileSync(join(ROOT, 'src/seo/en.generated.js'),
  header('English SEO catalog') +
  `export const SITE_EN = ${JSON.stringify(seo.site, null, 2)}\n\n` +
  `export const DEVLOG_EN = ${JSON.stringify(seo.devlog, null, 2)}\n\n` +
  `export const PROJECTS_EN = ${JSON.stringify(seo.projects, null, 2)}\n\n` +
  `export const DEVLOG_DATES_EN = ${JSON.stringify(seo.dates, null, 2)}\n`)

console.log(`[fetch-cms] ok — ${en.projects.items.length} projects, ${en.devlog.entries.length} devlog entries`)
