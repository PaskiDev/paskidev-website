/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useTranslation } from 'react-i18next'
import { useIsMobile } from '../hooks/useIsMobile'

const ITEMS = ['react', 'three.js', 'r3f', 'vite', 'bun', 'tailwind']

const Stack = () => {
  const { t } = useTranslation()
  const isMobile = useIsMobile()
  if (isMobile) return null
  return (
  <div
    style={{
      position: 'fixed',
      bottom: 12,
      right: 12,
      zIndex: 999990,
      height: 32,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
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
    <span style={{ color: 'rgba(255,255,255,0.45)' }}>{t('stack.builtWith')}</span>
    {ITEMS.map(item => (
      <span key={item} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ opacity: 0.4 }}>·</span>
        <span>{item}</span>
      </span>
    ))}
  </div>
  )
}

export default Stack
