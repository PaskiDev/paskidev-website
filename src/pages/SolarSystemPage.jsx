/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { lazy, Suspense, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
const SolarSystem = lazy(() => import('../components/SolarSystem'))
import Console from '../components/Console'
import Menu from '../components/Menu'
import Logo from '../components/Logo'
import Stack from '../components/Stack'
import LangSwitcher from '../components/LangSwitcher'
import Copyright from '../components/Copyright'
import CookieNotice from '../components/CookieNotice'
import Visitors from '../components/Visitors'
import Analytics from '../components/Analytics'
import ConsentManage from '../components/ConsentManage'
import { resolveSeo } from '../seo/catalog'

// Skip the WebGL canvas during prerender (react-snap uses ReactSnap UA)
// so the page can settle and emit a snapshot. The scene mounts on real visits.
const isPrerender = typeof navigator !== 'undefined' && /ReactSnap/i.test(navigator.userAgent)

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

const HREFLANG_ATTR = 'data-paskidev-hreflang'

const replaceHreflangTags = (alternates) => {
  if (typeof document === 'undefined') return
  // Remove previous hreflang tags we added
  document.head.querySelectorAll(`link[${HREFLANG_ATTR}]`).forEach(el => el.remove())
  // Insert new ones
  for (const alt of alternates) {
    const link = document.createElement('link')
    link.setAttribute('rel', 'alternate')
    link.setAttribute('hreflang', alt.lang)
    link.setAttribute('href', alt.href)
    link.setAttribute(HREFLANG_ATTR, '')
    document.head.appendChild(link)
  }
}

function SolarSystemPage({ initialDrawer = null }) {
  const [api, setApi] = useState(null)
  const [sceneReady, setSceneReady] = useState(false)
  const { pathname } = useLocation()
  const { i18n } = useTranslation()

  // Defer the WebGL scene until the browser is idle so it doesn't block FCP/LCP/TBT.
  useEffect(() => {
    if (isPrerender) return
    const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 200))
    const cancel = window.cancelIdleCallback || clearTimeout
    const handle = schedule(() => setSceneReady(true), { timeout: 1500 })
    return () => cancel(handle)
  }, [])

  // Sync title + meta + hreflang with the current route so react-snap captures them per page
  useEffect(() => {
    const seo = resolveSeo(pathname)
    document.title = seo.title
    setMeta('meta[name="description"]', 'content', seo.description)
    setMeta('link[rel="canonical"]', 'href', seo.url)
    setMeta('meta[property="og:title"]', 'content', seo.title)
    setMeta('meta[property="og:description"]', 'content', seo.description)
    setMeta('meta[property="og:url"]', 'content', seo.url)
    setMeta('meta[property="og:type"]', 'content', seo.ogType)
    setMeta('meta[property="og:image"]', 'content', seo.ogImage)
    setMeta('meta[name="twitter:title"]', 'content', seo.title)
    setMeta('meta[name="twitter:description"]', 'content', seo.description)
    setMeta('meta[name="twitter:image"]', 'content', seo.ogImage)
    replaceHreflangTags(seo.alternates || [])

    // Sync i18n with route language (deep-link to /es/devlog/x switches site to es)
    if (seo.lang && i18n.language?.split('-')[0] !== seo.lang) {
      i18n.changeLanguage(seo.lang)
    }
  }, [pathname, i18n])

  return (
    <>
      {!isPrerender && sceneReady && (
        <Suspense fallback={null}>
          <SolarSystem onReady={setApi} />
        </Suspense>
      )}
      <Logo />
      <LangSwitcher />
      <Console api={api} />
      <Menu initialDrawer={initialDrawer} />
      <Visitors />
      <Stack />
      <Copyright />
      <CookieNotice />
      <ConsentManage />
      <Analytics />
    </>
  )
}

export default SolarSystemPage
