/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * GDPR/ePrivacy consent banner. Shown until the user makes a choice
 * (accept = enable analytics, reject = strict-necessary only).
 */

import { useTranslation } from 'react-i18next'
import { useConsent } from '../hooks/useConsent'

const CookieNotice = () => {
  const { t } = useTranslation()
  const { status, accept, reject } = useConsent()

  if (status === 'accepted' || status === 'rejected') return null

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 56,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999988,
        maxWidth: 560,
        width: 'calc(100vw - 48px)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 12,
        padding: '12px 16px',
        borderRadius: 12,
        background: 'rgba(10, 12, 20, 0.6)',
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
      <span style={{ flex: 1, minWidth: 220 }}>{t('cookies.message')}</span>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={reject}
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            fontSize: 11,
            fontFamily: 'monospace',
            color: 'rgba(255,255,255,0.85)',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.18)',
            cursor: 'pointer',
            letterSpacing: 1
          }}
        >
          {t('cookies.reject')}
        </button>
        <button
          onClick={accept}
          style={{
            padding: '6px 14px',
            borderRadius: 999,
            fontSize: 11,
            fontFamily: 'monospace',
            color: '#fff',
            background: 'rgba(255,255,255,0.18)',
            border: '1px solid rgba(255,255,255,0.32)',
            cursor: 'pointer',
            letterSpacing: 1,
            fontWeight: 500
          }}
        >
          {t('cookies.accept')}
        </button>
      </div>
    </div>
  )
}

export default CookieNotice
