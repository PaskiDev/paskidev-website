/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const COOKIE_KEY = 'paskidev_cookie_notice'

const readCookie = (key) => {
  if (typeof document === 'undefined') return null
  const match = document.cookie.split('; ').find(c => c.startsWith(key + '='))
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null
}

const writeCookie = (key, value) => {
  if (typeof document === 'undefined') return
  const maxAge = 60 * 60 * 24 * 365
  document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`
}

const CookieNotice = () => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(() => readCookie(COOKIE_KEY) !== 'dismissed')

  const dismiss = () => {
    writeCookie(COOKIE_KEY, 'dismissed')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 56,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999988,
        maxWidth: 520,
        width: 'calc(100vw - 48px)',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 14px',
        borderRadius: 10,
        background: 'rgba(10, 12, 20, 0.55)',
        backdropFilter: 'blur(14px) saturate(140%)',
        WebkitBackdropFilter: 'blur(14px) saturate(140%)',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
        color: 'rgba(255,255,255,0.85)',
        fontFamily: 'monospace',
        fontSize: 12,
        lineHeight: 1.45
      }}
    >
      <span style={{ flex: 1 }}>{t('cookies.message')}</span>
      <button
        onClick={dismiss}
        style={{
          padding: '4px 14px',
          borderRadius: 999,
          fontSize: 11,
          fontFamily: 'monospace',
          color: '#fff',
          background: 'rgba(255,255,255,0.16)',
          border: '1px solid rgba(255,255,255,0.32)',
          cursor: 'pointer',
          letterSpacing: 1,
          textTransform: 'uppercase'
        }}
      >
        {t('cookies.accept')}
      </button>
    </div>
  )
}

export default CookieNotice
