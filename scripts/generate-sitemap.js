/**
 * Copyright (c) 2026 PaskiDev
 *
 * Generate sitemap.xml with hreflang alternates from src/seo/catalog.js.
 * Run via `bun scripts/generate-sitemap.js`.
 */

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  SITE_URL,
  SUPPORTED_LANGS,
  DEFAULT_LANG,
  buildUrl,
  DEVLOG_DATES
} from '../src/seo/catalog.js'

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url))

const SECTIONS = [
  { path: '', priority: '1.0', changefreq: 'weekly' },
  { path: 'about', priority: '0.8', changefreq: 'monthly' },
  { path: 'devlog', priority: '0.8', changefreq: 'weekly' },
  { path: 'devlog/gitorii-pipelines', priority: '0.7', changefreq: 'monthly' },
  { path: 'devlog/svitrio', priority: '0.7', changefreq: 'monthly' },
  { path: 'devlog/cv-generator', priority: '0.7', changefreq: 'monthly' },
  { path: 'devlog/gitorii-0-5', priority: '0.7', changefreq: 'monthly' },
  { path: 'devlog/building-paskidev', priority: '0.7', changefreq: 'monthly' },
  { path: 'devlog/gitorii', priority: '0.7', changefreq: 'monthly' },
  { path: 'devlog/gate', priority: '0.7', changefreq: 'monthly' },
  { path: 'projects', priority: '0.8', changefreq: 'monthly' },
  { path: 'projects/gitorii', priority: '0.7', changefreq: 'monthly' },
  { path: 'projects/gate', priority: '0.7', changefreq: 'monthly' },
  { path: 'projects/paskidev', priority: '0.6', changefreq: 'monthly' },
  { path: 'projects/cv-generator', priority: '0.7', changefreq: 'monthly' },
  { path: 'projects/svitrio', priority: '0.7', changefreq: 'monthly' }
]

const lastmodFor = (sectionPath) => {
  const parts = sectionPath.split('/')
  if (parts[0] === 'devlog' && parts[1] && DEVLOG_DATES[parts[1]]) return DEVLOG_DATES[parts[1]]
  return null
}

const escape = (s) => s.replace(/&/g, '&amp;')

const buildSitemap = () => {
  const urls = []
  for (const sec of SECTIONS) {
    for (const lang of SUPPORTED_LANGS) {
      const loc = buildUrl(lang, sec.path)
      const alternates = SUPPORTED_LANGS
        .map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${escape(buildUrl(l, sec.path))}" />`)
        .join('\n')
      const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(buildUrl(DEFAULT_LANG, sec.path))}" />`
      const lastmod = lastmodFor(sec.path)
      const lastmodLine = lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''
      urls.push(
`  <url>
    <loc>${escape(loc)}</loc>
${lastmodLine}    <changefreq>${sec.changefreq}</changefreq>
    <priority>${sec.priority}</priority>
${alternates}
${xDefault}
  </url>`
      )
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

const out = buildSitemap()
const target = join(SCRIPT_DIR, '..', 'public', 'sitemap.xml')
writeFileSync(target, out, 'utf8')
console.log(`[sitemap] wrote ${target} with ${SECTIONS.length * SUPPORTED_LANGS.length} URLs`)
