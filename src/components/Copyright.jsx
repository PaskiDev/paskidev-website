/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useIsMobile } from '../hooks/useIsMobile'

const Copyright = () => {
  const isMobile = useIsMobile()
  if (isMobile) return null
  return (
  <div
    style={{
      position: 'fixed',
      bottom: 12,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 999985,
      height: 32,
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0 14px',
      borderRadius: 999,
      background: 'rgba(255,255,255,0.06)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.18)',
      color: 'rgba(255,255,255,0.6)',
      fontFamily: 'monospace',
      fontSize: 11,
      letterSpacing: 1,
      userSelect: 'none',
      pointerEvents: 'none',
      boxSizing: 'border-box'
    }}
  >
    © {new Date().getFullYear()} PaskiDev
  </div>
  )
}

export default Copyright
