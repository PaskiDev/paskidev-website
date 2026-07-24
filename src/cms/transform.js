/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Pure transform: svitrio Delivery API nodes (project "web") → the site's
 * content shapes. Shared by scripts/fetch-cms.mjs (build-time snapshot),
 * server.js (realtime SEO) and src/cms/live.js (realtime client copy).
 */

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

/**
 * Returns { en, seo: { site, devlog, projects, dates } } or null when the
 * expected root nodes are missing (caller keeps whatever it already has).
 */
export const transformNodes = (nodes) => {
  const roots = Object.fromEntries(nodes.filter(n => !n.parent_id).map(n => [n.slug, n]))
  for (const slug of ['about', 'ui', 'devlog', 'projects']) {
    if (!roots[slug]) return null
  }
  const childrenOf = (parent) => nodes
    .filter(n => n.parent_id === parent.id)
    .sort((a, b) => (a.meta?.order ?? 999) - (b.meta?.order ?? 999))

  const uiItems = (roots.ui.blocks ?? []).find(b => b.type === 'mkt_ui')?.data?.items ?? []
  const ui = {}
  const seoStrings = {}
  for (const { key, value } of uiItems) {
    const [head, ...rest] = key.split('.')
    const target = head === 'seo' ? seoStrings : ((ui[head] ??= {}), ui[head])
    target[rest.join('.')] = key === 'console.help' ? value.split('\n') : value
  }

  const projectNodes = childrenOf(roots.projects)
  const devlogNodes = childrenOf(roots.devlog)

  const en = {
    console: ui.console,
    stack: ui.stack,
    visitors: ui.visitors,
    cookies: ui.cookies,
    nav: ui.nav,
    about: { body: bodyOf(richDoc(roots.about) ?? { content: [] }) },
    projects: {
      empty: ui.projects.empty,
      items: projectNodes.map(n => ({
        id: n.slug,
        title: n.title,
        description: textOf(richDoc(n) ?? { content: [] }),
        tags: n.meta?.tags ?? []
      }))
    },
    devlog: {
      empty: ui.devlog.empty,
      entries: devlogNodes.map(n => ({
        id: n.slug,
        title: n.title,
        date: n.meta?.date,
        excerpt: n.meta?.excerpt ?? '',
        body: bodyOf(richDoc(n) ?? { content: [] })
      }))
    }
  }

  const seo = {
    site: {
      name: 'PaskiDev',
      defaultTitle: seoStrings.defaultTitle,
      defaultDescription: seoStrings.defaultDescription,
      aboutTitleSuffix: seoStrings.aboutTitleSuffix,
      devlogTitleSuffix: seoStrings.devlogTitleSuffix,
      devlogDescription: seoStrings.devlogDescription,
      projectsTitleSuffix: seoStrings.projectsTitleSuffix,
      projectsDescription: seoStrings.projectsDescription,
      devlogPostSuffix: seoStrings.devlogPostSuffix,
      projectPostSuffix: seoStrings.projectPostSuffix
    },
    devlog: Object.fromEntries(devlogNodes.map(n => [
      n.slug, { title: n.title, description: n.meta?.excerpt ?? '' }
    ])),
    projects: Object.fromEntries(projectNodes.map(n => [
      n.slug, { title: n.title, description: n.meta?.seo_description ?? textOf(richDoc(n) ?? { content: [] }) }
    ])),
    dates: Object.fromEntries(devlogNodes.filter(n => n.meta?.date).map(n => [n.slug, n.meta.date]))
  }

  return { en, seo }
}
