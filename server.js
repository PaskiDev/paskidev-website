/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { join, normalize } from 'node:path'
import { mkdirSync } from 'node:fs'
import { Database } from 'bun:sqlite'
import { resolveSeo } from './src/seo/catalog.js'

const PORT = Number(process.env.PORT ?? 3001)
const HOST = process.env.HOST ?? '0.0.0.0'
const DIST = join(import.meta.dir, 'dist')
const INDEX = join(DIST, 'index.html')
const DATA_DIR = process.env.DATA_DIR ?? join(import.meta.dir, 'data')
const DB_PATH = join(DATA_DIR, 'visits.db')

const SESSION_COOKIE = 'paskidev_session'
const SESSION_TTL_MS = 30 * 60 * 1000 // 30 minutes

// ── DB setup ─────────────────────────────────────────────
mkdirSync(DATA_DIR, { recursive: true })
const db = new Database(DB_PATH)
db.exec(`
  CREATE TABLE IF NOT EXISTS visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session TEXT NOT NULL,
    visited_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_visits_visited_at ON visits(visited_at);
  CREATE INDEX IF NOT EXISTS idx_visits_session_at ON visits(session, visited_at);
`)
const insertVisit = db.prepare('INSERT INTO visits (session, visited_at) VALUES (?, ?)')
const totalQuery = db.prepare('SELECT COUNT(*) AS n FROM visits')
const todayQuery = db.prepare('SELECT COUNT(*) AS n FROM visits WHERE visited_at >= ?')
const sessionRecentQuery = db.prepare(
  'SELECT id FROM visits WHERE session = ? AND visited_at >= ? LIMIT 1'
)

const getCounts = () => {
  const startOfDay = new Date()
  startOfDay.setHours(0, 0, 0, 0)
  return {
    total: totalQuery.get().n,
    today: todayQuery.get(startOfDay.getTime()).n
  }
}

// ── Helpers ──────────────────────────────────────────────
const isAsset = (pathname) => pathname.startsWith('/assets/')

const cacheHeadersFor = (pathname) => {
  if (isAsset(pathname)) return { 'Cache-Control': 'public, max-age=31536000, immutable' }
  if (pathname === '/index.html' || pathname === '/') {
    return { 'Cache-Control': 'no-store, no-cache, must-revalidate' }
  }
  return {}
}

const safeJoin = (root, requested) => {
  const target = normalize(join(root, requested))
  if (!target.startsWith(root)) return null
  return target
}

// ── HTML SEO injection ───────────────────────────────────
let cachedHtml = null
const getIndexHtml = async () => {
  if (cachedHtml === null) {
    const file = Bun.file(INDEX)
    cachedHtml = await file.text()
  }
  return cachedHtml
}

const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const renderIndexFor = async (pathname) => {
  const html = await getIndexHtml()
  const seo = resolveSeo(pathname)
  const title = escapeHtml(seo.title)
  const description = escapeHtml(seo.description)
  const url = escapeHtml(seo.url)
  const ogImage = escapeHtml(seo.ogImage)
  const ogType = escapeHtml(seo.ogType)

  let out = html
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
  out = out.replace(
    /<meta name="description"[^>]*>/,
    `<meta name="description" content="${description}" />`
  )
  const hreflangTags = (seo.alternates || [])
    .map(a => `<link rel="alternate" hreflang="${escapeHtml(a.lang)}" href="${escapeHtml(a.href)}" />`)
    .join('')
  out = out.replace(
    /<link rel="canonical"[^>]*>/,
    `<link rel="canonical" href="${url}" />${hreflangTags}`
  )
  out = out.replace(
    /<meta property="og:title"[^>]*>/,
    `<meta property="og:title" content="${title}" />`
  )
  out = out.replace(
    /<meta property="og:description"[^>]*>/,
    `<meta property="og:description" content="${description}" />`
  )
  out = out.replace(
    /<meta property="og:url"[^>]*>/,
    `<meta property="og:url" content="${url}" />`
  )
  out = out.replace(
    /<meta property="og:type"[^>]*>/,
    `<meta property="og:type" content="${ogType}" />`
  )
  out = out.replace(
    /<meta property="og:image"[^>]*>/,
    `<meta property="og:image" content="${ogImage}" />`
  )
  out = out.replace(
    /<meta name="twitter:title"[^>]*>/,
    `<meta name="twitter:title" content="${title}" />`
  )
  out = out.replace(
    /<meta name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${description}" />`
  )
  out = out.replace(
    /<meta name="twitter:image"[^>]*>/,
    `<meta name="twitter:image" content="${ogImage}" />`
  )
  return out
}

const parseCookies = (req) => {
  const header = req.headers.get('cookie') || ''
  const out = {}
  for (const part of header.split(';')) {
    const [k, ...rest] = part.trim().split('=')
    if (!k) continue
    out[k] = decodeURIComponent(rest.join('=') || '')
  }
  return out
}

const newSession = () => {
  // Random 16-byte hex without crypto.subtle dependency
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('')
}

const sessionCookieHeader = (id) => {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000)
  return `${SESSION_COOKIE}=${id}; Path=/; Max-Age=${maxAge}; SameSite=Lax; HttpOnly`
}

// ── Endpoints ────────────────────────────────────────────
const handleVisit = (req) => {
  const cookies = parseCookies(req)
  let session = cookies[SESSION_COOKIE]
  let setCookie = null
  const now = Date.now()
  const cutoff = now - SESSION_TTL_MS

  if (!session || session.length < 16) {
    session = newSession()
    setCookie = sessionCookieHeader(session)
  }

  // Dedup: only count if no visit by this session within TTL window
  const recent = sessionRecentQuery.get(session, cutoff)
  if (!recent) {
    insertVisit.run(session, now)
  }

  const counts = getCounts()
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  if (setCookie) headers['Set-Cookie'] = setCookie
  return new Response(JSON.stringify(counts), { headers })
}

const handleStats = () => {
  return new Response(JSON.stringify(getCounts()), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  })
}

// ── Server ───────────────────────────────────────────────
const server = Bun.serve({
  hostname: HOST,
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url)
    const pathname = decodeURIComponent(url.pathname)

    // API
    if (pathname === '/api/visit' && req.method === 'POST') return handleVisit(req)
    if (pathname === '/api/stats' && req.method === 'GET') return handleStats()

    // Root and SPA-style routes always get SEO-injected index.html
    const SUPPORTED_LANG_PREFIXES = ['/es', '/ca', '/ja', '/zh', '/ar', '/uk']
    const langPrefix = SUPPORTED_LANG_PREFIXES.find(p => pathname === p || pathname.startsWith(p + '/'))
    const noLang = langPrefix ? pathname.slice(langPrefix.length) || '/' : pathname
    const isHtmlRoute =
      noLang === '/' ||
      noLang === '/index.html' ||
      noLang.startsWith('/about') ||
      noLang.startsWith('/devlog') ||
      noLang.startsWith('/projects')

    if (isHtmlRoute) {
      const html = await renderIndexFor(pathname)
      return new Response(html, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        }
      })
    }

    // Static files (assets, robots.txt, sitemap.xml, manifest, og-image, etc.)
    const candidate = safeJoin(DIST, pathname)
    if (candidate) {
      // Serve pre-compressed sibling (.br / .gz) when the client accepts it
      const accept = req.headers.get('accept-encoding') || ''
      const original = Bun.file(candidate)
      if (await original.exists()) {
        const baseHeaders = { ...cacheHeadersFor(pathname) }
        if (accept.includes('br')) {
          const br = Bun.file(`${candidate}.br`)
          if (await br.exists()) {
            return new Response(br, {
              headers: {
                ...baseHeaders,
                'Content-Type': original.type,
                'Content-Encoding': 'br',
                Vary: 'Accept-Encoding'
              }
            })
          }
        }
        if (accept.includes('gzip')) {
          const gz = Bun.file(`${candidate}.gz`)
          if (await gz.exists()) {
            return new Response(gz, {
              headers: {
                ...baseHeaders,
                'Content-Type': original.type,
                'Content-Encoding': 'gzip',
                Vary: 'Accept-Encoding'
              }
            })
          }
        }
        return new Response(original, { headers: baseHeaders })
      }
    }

    // SPA fallback for any other non-asset path → also gets injected meta
    if (!isAsset(pathname)) {
      const html = await renderIndexFor(pathname)
      return new Response(html, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate'
        }
      })
    }

    return new Response('Not found', { status: 404 })
  },
  error(err) {
    console.error('[server] error:', err)
    return new Response('Internal Server Error', { status: 500 })
  }
})

console.log(`[server] listening on http://${server.hostname}:${server.port}`)
console.log(`[server] db: ${DB_PATH}`)
