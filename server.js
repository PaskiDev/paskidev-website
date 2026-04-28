/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { join, normalize } from 'node:path'
import { mkdirSync } from 'node:fs'
import { Database } from 'bun:sqlite'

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

    // Static
    const candidate = safeJoin(DIST, pathname === '/' ? '/index.html' : pathname)
    if (candidate) {
      const file = Bun.file(candidate)
      if (await file.exists()) {
        return new Response(file, { headers: { ...cacheHeadersFor(pathname) } })
      }
    }

    // SPA fallback for non-asset paths
    if (!isAsset(pathname)) {
      const file = Bun.file(INDEX)
      if (await file.exists()) {
        return new Response(file, {
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': 'no-store, no-cache, must-revalidate'
          }
        })
      }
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
