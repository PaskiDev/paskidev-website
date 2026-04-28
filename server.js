/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { join, normalize } from 'node:path'

const PORT = Number(process.env.PORT ?? 3001)
const HOST = process.env.HOST ?? '0.0.0.0'
const DIST = join(import.meta.dir, 'dist')
const INDEX = join(DIST, 'index.html')

const isAsset = (pathname) => pathname.startsWith('/assets/')

const cacheHeadersFor = (pathname) => {
  if (isAsset(pathname)) return { 'Cache-Control': 'public, max-age=31536000, immutable' }
  if (pathname === '/index.html' || pathname === '/') {
    return { 'Cache-Control': 'no-store, no-cache, must-revalidate' }
  }
  return {}
}

const safeJoin = (root, requested) => {
  // Resolve and ensure result stays inside root (defence against ../ traversal)
  const target = normalize(join(root, requested))
  if (!target.startsWith(root)) return null
  return target
}

const server = Bun.serve({
  hostname: HOST,
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url)
    const pathname = decodeURIComponent(url.pathname)

    // Try exact file under dist/
    const candidate = safeJoin(DIST, pathname === '/' ? '/index.html' : pathname)
    if (candidate) {
      const file = Bun.file(candidate)
      if (await file.exists()) {
        return new Response(file, {
          headers: { ...cacheHeadersFor(pathname) }
        })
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
