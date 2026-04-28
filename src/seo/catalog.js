/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Catalog of entries for SEO meta injection. Used by both the client (React Router)
 * and the server (server.js) to keep titles/descriptions in sync.
 */

const SITE_URL = 'https://paski.dev'
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

const SITE = {
  name: 'PaskiDev',
  defaultTitle: 'PaskiDev — Lead Full Stack Developer',
  defaultDescription:
    'Personal site of Pasqual Peñalver Collado (PaskiDev): Lead Full Stack Developer in Barcelona. Procedurally generated 3D solar system, in-page console, projects, devlog. Rust, Go, React, Three.js.'
}

const DEVLOG = [
  {
    id: 'cv-generator',
    date: '2026-04-29',
    title: 'CV Generator — live-preview, neumorphic, multi-CV',
    description:
      'A React + FastAPI CV editor with drag-and-drop, neumorphic palettes, dynamic narrow/wide/full layout, multi-CV templates and Chromium-headless PDF export.'
  },
  {
    id: 'building-paskidev',
    date: '2026-04-27',
    title: 'Building paskidev.com',
    description:
      'A landing page that pretends to be a universe. No routing, no scroll, no pages — just a single canvas you can talk to.'
  },
  {
    id: 'gitorii',
    date: '2026-04-23',
    title: 'Gitorii — a human-first Git client',
    description:
      'A Git client written in Rust with simplified verbs, a built-in secret scanner, snapshots, and multi-platform mirroring.'
  },
  {
    id: 'gate',
    date: '2026-04-15',
    title: 'Gate — a DSL for VCS workflow automation',
    description:
      'Replacing Makefiles and CI/CD YAML with a small, readable language built around tasks, dependencies, and parallel execution.'
  }
]

const PROJECTS = [
  {
    id: 'gitorii',
    title: 'Gitorii',
    description:
      'A human-first Git client written in Rust. Simplified commands, pre-commit secret scanner, local snapshots, multi-platform mirroring and a full TUI. Currently v0.3.1.'
  },
  {
    id: 'gate',
    title: 'Gate',
    description:
      'A DSL for version-control workflow automation. Replaces Makefiles and CI/CD YAML with readable syntax. Supports parallel execution and multi-channel notifications. v0.1.0.'
  },
  {
    id: 'paskidev',
    title: 'paskidev.com',
    description:
      'This site. A 3D solar system you can talk to. Procedural systems, a glass console, and frosted side drawers — all in one page that never reloads.'
  },
  {
    id: 'cv-generator',
    title: 'CV Generator',
    description:
      'Live-preview CV editor with multi-CV management, neumorphic palettes, dynamic narrow/wide/full section layout, drag-and-drop reordering and Chromium-headless PDF export. React + Vite frontend, FastAPI + SQLite backend.'
  }
]

// Resolve route → SEO metadata
export const resolveSeo = (pathname) => {
  const parts = (pathname || '/').split('/').filter(Boolean)
  const url = `${SITE_URL}${pathname || '/'}`
  const fallback = {
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    url,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website'
  }

  if (parts.length === 0) return fallback

  const [section, id] = parts

  if (section === 'about') {
    return {
      title: `About — ${SITE.name}`,
      description: SITE.defaultDescription,
      url,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'profile'
    }
  }

  if (section === 'devlog') {
    if (!id) {
      return {
        title: `Devlog — ${SITE.name}`,
        description: 'Notes on the systems and tools I build: paskidev.com, Gitorii, Gate.',
        url,
        ogImage: DEFAULT_OG_IMAGE,
        ogType: 'website'
      }
    }
    const entry = DEVLOG.find(e => e.id === id)
    if (!entry) return fallback
    return {
      title: `${entry.title} — ${SITE.name} Devlog`,
      description: entry.description,
      url,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'article',
      publishedTime: entry.date
    }
  }

  if (section === 'projects') {
    if (!id) {
      return {
        title: `Projects — ${SITE.name}`,
        description: 'Open-source and personal projects: Gitorii, Gate, paskidev.com.',
        url,
        ogImage: DEFAULT_OG_IMAGE,
        ogType: 'website'
      }
    }
    const project = PROJECTS.find(p => p.id === id)
    if (!project) return fallback
    return {
      title: `${project.title} — ${SITE.name} Projects`,
      description: project.description,
      url,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website'
    }
  }

  return fallback
}

export const ALL_ROUTES = [
  '/',
  '/about',
  '/devlog',
  ...DEVLOG.map(e => `/devlog/${e.id}`),
  '/projects',
  ...PROJECTS.map(p => `/projects/${p.id}`)
]

export { SITE_URL, SITE, DEVLOG, PROJECTS }
