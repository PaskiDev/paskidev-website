/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useEffect } from 'react'
import TerminalOverlay from './TerminalOverlay'
import MenuOverlay from './MenuOverlay'
import LogoOverlay from './LogoOverlay'

const FloatingOverlay = () => {
  const [isVisible, setIsVisible] = useState(true)

  // Toggle overlay with Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsVisible(!isVisible)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isVisible])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 9999 }}>
      {/* Terminal Window - Bottom Left */}
      <div className="pointer-events-auto">
        <TerminalOverlay />
      </div>

      {/* Menu Window - Top Right */}
      <div className="pointer-events-auto">
        <MenuOverlay />
      </div>

      {/* Logo Window - Top Right */}
      <div className="pointer-events-auto">
        <LogoOverlay />
      </div>

      {/* ESC hint */}
      <div className="fixed bottom-4 right-4 pointer-events-none">
        <div className="glass-panel p-2 text-xs text-white/70">
          Press <span className="bg-white/20 px-1 rounded">ESC</span> to toggle
        </div>
      </div>
    </div>
  )
}

export default FloatingOverlay
