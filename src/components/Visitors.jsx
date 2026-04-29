/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useIsMobile } from '../hooks/useIsMobile'

const Visitors = () => {
  const { t } = useTranslation()
  const isMobile = useIsMobile()
  const [counts, setCounts] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/visit', { method: 'POST', credentials: 'same-origin' })
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (cancelled) return
        // In dev (no server.js), fall back to a placeholder so the badge is still visible
        setCounts(data ?? { total: 0, today: 0 })
      })
      .catch(() => {
        if (!cancelled) setCounts({ total: 0, today: 0 })
      })
    return () => { cancelled = true }
  }, [])

  if (!counts) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: isMobile ? 56 : 100,
        left: isMobile ? 12 : undefined,
        right: isMobile ? undefined : 12,
        zIndex: 999985,
        height: 32,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 14px',
        borderRadius: 999,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.18)',
        color: 'rgba(255,255,255,0.7)',
        fontFamily: 'monospace',
        fontSize: 11,
        letterSpacing: 1,
        userSelect: 'none',
        pointerEvents: 'none',
        boxSizing: 'border-box'
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'rgba(74, 222, 128, 0.85)',
          boxShadow: '0 0 6px rgba(74, 222, 128, 0.6)'
        }} />
        <span style={{ color: 'rgba(255,255,255,0.45)' }}>{t('visitors.label')}</span>
      </span>
      <span><span style={{ color: 'rgba(255,255,255,0.45)' }}>{t('visitors.total')}</span> {counts.total.toLocaleString()}</span>
      <span style={{ opacity: 0.4 }}>·</span>
      <span><span style={{ color: 'rgba(255,255,255,0.45)' }}>{t('visitors.today')}</span> {counts.today.toLocaleString()}</span>
    </div>
  )
}

export default Visitors
