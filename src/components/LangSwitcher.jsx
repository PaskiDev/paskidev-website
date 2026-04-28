/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGS } from '../i18n'

const LANG_LABELS = { en: 'EN', es: 'ES', ja: 'JA', ca: 'CA', zh: 'ZH', ar: 'AR', uk: 'UK' }

const LangSwitcher = () => {
  const { i18n } = useTranslation()
  const current = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0]

  return (
    <div
      style={{
        position: 'fixed',
        top: 12,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 999990,
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: '4px 6px',
        borderRadius: 999,
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.18)',
        fontFamily: 'monospace'
      }}
    >
      {SUPPORTED_LANGS.map(code => {
        const active = code === current
        return (
          <button
            key={code}
            onClick={() => i18n.changeLanguage(code)}
            style={{
              padding: '3px 10px',
              borderRadius: 999,
              fontSize: 11,
              letterSpacing: 1,
              color: active ? '#fff' : 'rgba(255,255,255,0.55)',
              background: active ? 'rgba(255,255,255,0.18)' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit'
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
