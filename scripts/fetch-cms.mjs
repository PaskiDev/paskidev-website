/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Pulls the site's English copy from the svitrio CMS (tenant paskidev,
 * project "web") and regenerates:
 *   - src/i18n/en.js          (canonical EN strings, consumed by i18next)
 *   - src/seo/en.generated.js (EN SEO catalog pieces, consumed by catalog.js)
 *
 * Runs as part of prebuild. If the CMS is unreachable the script warns and
 * exits 0, leaving the committed snapshot in place so builds never break.
 */

import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

const API = process.env.SVITRIO_DELIVERY_API ?? 'https://paskidev-api.svitrio.com'
const PROJECT = 'web'
const ROOT = join(import.meta.dir, '..')

// ── ProseMirror → drawer body model ──────────────────────
const textOf = (node) => (node.content ?? []).map(c => c.text ?? textOf(c)).join('')

const listItemOf = (li) => {
  // A list item whose paragraph is a single link becomes { label, href }
  const para = (li.content ?? [])[0]
  const inline = para?.content ?? []
  if (inline.length === 1 && inline[0].marks?.some(m => m.type === 'link')) {
    const link = inline[0].marks.find(m => m.type === 'link')
    return { label: inline[0].text, href: link.attrs.href }
  }
  return textOf(li)
}

const bodyOf = (doc) => (doc.content ?? []).map(node => {
  if (node.type === 'heading') return { kind: 'h', text: textOf(node) }
  if (node.type === 'paragraph') return { kind: 'p', text: textOf(node) }
  if (node.type === 'bulletList') return { kind: 'list', items: (node.content ?? []).map(listItemOf) }
  return null
}).filter(Boolean)

const richDoc = (node) => (node.blocks ?? []).find(b => b.type === 'rich_text')?.data?.doc

// ── fetch ────────────────────────────────────────────────
const res = await fetch(`${API}/api/p/${PROJECT}/nodes`)
if (!res.ok) {
  console.warn(`[fetch-cms] ${API} answered ${res.status} — keeping committed snapshot`)
  process.exit(0)
}
const { data: nodes } = await res.json()

const roots = Object.fromEntries(nodes.filter(n => !n.parent_id).map(n => [n.slug, n]))
for (const slug of ['about', 'ui', 'devlog', 'projects']) {
  if (!roots[slug]) {
    console.warn(`[fetch-cms] node /${slug} missing in CMS — keeping committed snapshot`)
    process.exit(0)
  }
}
const childrenOf = (parent) => nodes
  .filter(n => n.parent_id === parent.id)
  .sort((a, b) => (a.meta?.order ?? 999) - (b.meta?.order ?? 999))

// ── UI strings (mkt_ui) → nested i18n object ─────────────
const uiItems = (roots.ui.blocks ?? []).find(b => b.type === 'mkt_ui')?.data?.items ?? []
const ui = {}
const seo = {}
for (const { key, value } of uiItems) {
  const [head, ...rest] = key.split('.')
  const target = head === 'seo' ? seo : ((ui[head] ??= {}), ui[head])
  target[rest.join('.')] = key === 'console.help' ? value.split('\n') : value
}

// ── collections ──────────────────────────────────────────
const projectItems = childrenOf(roots.projects).map(n => ({
  id: n.slug,
  title: n.title,
  description: textOf(richDoc(n) ?? { content: [] }),
  tags: n.meta?.tags ?? []
}))

const devlogEntries = childrenOf(roots.devlog).map(n => ({
  id: n.slug,
  title: n.title,
  excerpt: n.meta?.excerpt ?? '',
  body: bodyOf(richDoc(n) ?? { content: [] })
}))

const en = {
  console: ui.console,
  stack: ui.stack,
  visitors: ui.visitors,
  cookies: ui.cookies,
  nav: ui.nav,
  about: { body: bodyOf(richDoc(roots.about) ?? { content: [] }) },
  projects: { empty: ui.projects.empty, items: projectItems },
  devlog: { empty: ui.devlog.empty, entries: devlogEntries }
}

// ── SEO catalog pieces ───────────────────────────────────
const SITE_EN = {
  name: 'PaskiDev',
  defaultTitle: seo.defaultTitle,
  defaultDescription: seo.defaultDescription,
  aboutTitleSuffix: seo.aboutTitleSuffix,
  devlogTitleSuffix: seo.devlogTitleSuffix,
  devlogDescription: seo.devlogDescription,
  projectsTitleSuffix: seo.projectsTitleSuffix,
  projectsDescription: seo.projectsDescription,
  devlogPostSuffix: seo.devlogPostSuffix,
  projectPostSuffix: seo.projectPostSuffix
}
const DEVLOG_EN = Object.fromEntries(devlogEntries.map(e => [e.id, { title: e.title, description: e.excerpt }]))
const PROJECTS_EN = Object.fromEntries(childrenOf(roots.projects).map(n => [
  n.slug, { title: n.title, description: n.meta?.seo_description ?? textOf(richDoc(n) ?? { content: [] }) }
]))
const DEVLOG_DATES_EN = Object.fromEntries(
  childrenOf(roots.devlog).filter(n => n.meta?.date).map(n => [n.slug, n.meta.date])
)

// ── emit ─────────────────────────────────────────────────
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
  `export const SITE_EN = ${JSON.stringify(SITE_EN, null, 2)}\n\n` +
  `export const DEVLOG_EN = ${JSON.stringify(DEVLOG_EN, null, 2)}\n\n` +
  `export const PROJECTS_EN = ${JSON.stringify(PROJECTS_EN, null, 2)}\n\n` +
  `export const DEVLOG_DATES_EN = ${JSON.stringify(DEVLOG_DATES_EN, null, 2)}\n`)

console.log(`[fetch-cms] ok — ${projectItems.length} projects, ${devlogEntries.length} devlog entries, ${uiItems.length} ui strings`)
