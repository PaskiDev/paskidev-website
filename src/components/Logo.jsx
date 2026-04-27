/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

const Logo = () => (
  <div
    style={{
      position: 'fixed',
      top: 12,
      left: 12,
      zIndex: 999990,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '6px 12px',
      borderRadius: 6,
      background: 'rgba(255,255,255,0.06)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.18)',
      color: '#fff',
      fontFamily: 'monospace',
      fontSize: 22,
      letterSpacing: 2,
      userSelect: 'none',
      pointerEvents: 'none',
      textShadow: '0 0 6px rgba(255,255,255,0.9), 0 0 14px rgba(255,255,255,0.6), 0 0 24px rgba(255,255,255,0.35)'
    }}
  >
    <img
      src="/logo_paskidev.svg"
      alt="PaskiDev"
      style={{
        width: 24,
        height: 24,
        display: 'block',
        filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.9)) drop-shadow(0 0 10px rgba(255,255,255,0.5)) drop-shadow(0 0 18px rgba(255,255,255,0.3))'
      }}
    />
    <span>PASKI.DEV</span>
  </div>
)

export default Logo
