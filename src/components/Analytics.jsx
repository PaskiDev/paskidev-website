/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Google Analytics 4 — only loaded after explicit consent (GDPR/ePrivacy).
 * Tracks SPA route changes by re-emitting page_view on each pathname change.
 */

import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useConsent, CONSENT_ACCEPTED } from '../hooks/useConsent'

const GA_ID = 'G-FW123T51VC'
const SCRIPT_ID = 'paskidev-ga4'

const injectGtag = () => {
  if (typeof document === 'undefined') return
  if (document.getElementById(SCRIPT_ID)) return

  // Loader script
  const s = document.createElement('script')
  s.id = SCRIPT_ID
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)

  // Init
  window.dataLayer = window.dataLayer || []
  window.gtag = function () { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  // anonymize_ip + send_page_view false; we control page_view manually for SPA
  window.gtag('config', GA_ID, {
    anonymize_ip: true,
    send_page_view: false
  })
}

const Analytics = () => {
  const { status } = useConsent()
  const { pathname } = useLocation()

  // Inject GA only when consent is accepted (and never on prerender). Defer until idle so
  // gtag.js does not contend with FCP/LCP work.
  useEffect(() => {
    if (typeof navigator !== 'undefined' && /ReactSnap/i.test(navigator.userAgent)) return
    if (status !== CONSENT_ACCEPTED) return
    const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 500))
    const cancel = window.cancelIdleCallback || clearTimeout
    const handle = schedule(() => injectGtag(), { timeout: 3000 })
    return () => cancel(handle)
  }, [status])

  // Emit page_view on SPA route changes (only after consent + gtag is ready)
  useEffect(() => {
    if (status !== CONSENT_ACCEPTED) return
    if (typeof window === 'undefined' || !window.gtag) return
    window.gtag('event', 'page_view', {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title
    })
  }, [pathname, status])

  return null
}

export default Analytics
