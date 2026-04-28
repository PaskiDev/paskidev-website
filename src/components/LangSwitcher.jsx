/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGS } from '../i18n'
import { useIsMobile } from '../hooks/useIsMobile'

const LANG_LABELS = { en: 'EN', es: 'ES', ja: 'JA', ca: 'CA', zh: 'ZH', ar: 'AR', uk: 'UK' }

const ITEM_WIDTH = 38
const PAD = 4

const LangSwitcher = () => {
  const { i18n } = useTranslation()
  const isMobile = useIsMobile()
  if (isMobile) return null
  const current = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0]
  const idx = Math.max(0, SUPPORTED_LANGS.indexOf(current))

  return (
    <div
      dir="ltr"
      style={{
        position: 'fixed',
        top: 12,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999990,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        padding: PAD,
        borderRadius: 999,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.18)',
        fontFamily: 'monospace',
        boxSizing: 'border-box'
      }}
    >
      {/* Sliding highlight */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: PAD,
          left: PAD,
          width: ITEM_WIDTH,
          height: 24,
          borderRadius: 999,
          background: 'rgba(255,255,255,0.18)',
          transform: `translateX(${idx * ITEM_WIDTH}px)`,
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: 'none'
        }}
      />
      {SUPPORTED_LANGS.map(code => {
        const active = code === current
        return (
          <button
            key={code}
            onClick={() => i18n.changeLanguage(code)}
            style={{
              position: 'relative',
              width: ITEM_WIDTH,
              height: 24,
              borderRadius: 999,
              fontSize: 11,
              letterSpacing: 1,
              color: active ? '#fff' : 'rgba(255,255,255,0.55)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'color 0.2s ease',
              padding: 0
            }}
          >
            {LANG_LABELS[code] ?? code.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}

export default LangSwitcher
