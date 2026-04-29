/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 *
 * Tiny "manage cookies" badge — lets users revoke consent so the banner reappears.
 * Only shown after the user has made a decision.
 */

import { useTranslation } from 'react-i18next'
import { useConsent, CONSENT_ACCEPTED } from '../hooks/useConsent'
import { useIsMobile } from '../hooks/useIsMobile'

const ConsentManage = () => {
  const { t } = useTranslation()
  const { status, reset } = useConsent()
  const isMobile = useIsMobile()

  if (status !== 'accepted' && status !== 'rejected') return null
  if (isMobile) return null // hide on mobile to avoid clutter; revoke via menu later

  const dotColor = status === CONSENT_ACCEPTED
    ? 'rgba(74, 222, 128, 0.85)'
    : 'rgba(255,255,255,0.45)'

  return (
    <button
      onClick={reset}
      title={t('cookies.revoke')}
      style={{
        position: 'fixed',
        bottom: 56,
        right: 12,
        zIndex: 999984,
        height: 32,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '0 12px',
        borderRadius: 999,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.18)',
        color: 'rgba(255,255,255,0.7)',
        fontFamily: 'monospace',
        fontSize: 11,
        letterSpacing: 1,
        cursor: 'pointer',
        boxSizing: 'border-box'
      }}
    >
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: dotColor
      }} />
      {t('cookies.manage')}
    </button>
  )
}

export default ConsentManage
