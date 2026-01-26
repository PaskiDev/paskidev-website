/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useRef, useEffect } from 'react'

const MenuOverlay = () => {
  const [position, setPosition] = useState({ x: window.innerWidth - 420, y: 20 })
  const [normalPosition, setNormalPosition] = useState({ x: window.innerWidth - 420, y: 20 })
  const [isMinimized, setIsMinimized] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  
  const menuRef = useRef(null)

  const menuItems = [
    { label: 'about me', path: '/about' },
    { label: 'portfolio', path: '/portfolio' },
    { label: 'devlog', path: '/devlog' }
  ]

  const handleMouseDown = (e) => {
    if (isMinimized) return
    const rect = menuRef.current.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
    setIsDragging(true)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    
    const windowWidth = isMinimized ? 160 : 380
    const windowHeight = isMinimized ? 20 : 40
    
    // Calculate new position with viewport constraints
    let newX = e.clientX - dragOffset.x
    let newY = e.clientY - dragOffset.y
    
    // Constrain to viewport boundaries
    newX = Math.max(0, Math.min(window.innerWidth - windowWidth, newX))
    newY = Math.max(0, Math.min(window.innerHeight - windowHeight, newY))
    
    const newPosition = { x: newX, y: newY }
    setPosition(newPosition)
    
    // Update normal position if not minimized
    if (!isMinimized) {
      setNormalPosition(newPosition)
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, dragOffset])

  const toggleMinimize = () => {
    if (isMinimized) {
      // Restore to normal position
      setPosition(normalPosition)
      setIsMinimized(false)
    } else {
      // Save current position and minimize to top right
      setNormalPosition(position)
      setPosition({ x: window.innerWidth - 220, y: 20 })
      setIsMinimized(true)
    }
  }

  return (
    <div
      ref={menuRef}
      className="fixed glass-panel"
      style={{
        left: position.x,
        top: position.y,
        width: isMinimized ? 160 : 380,
        height: isMinimized ? 20 : 40,
        zIndex: 10000,
        transition: isMinimized ? 'all 0.3s ease' : 'none'
      }}
    >
      {/* Simple Menu Content - Just Text */}
      <div 
        className="px-6 py-2 flex items-center justify-center cursor-move h-full"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center justify-between px-1 w-full">
          {menuItems.map((item, index) => (
            <span
              key={index}
              className="text-white text-sm font-medium hover:underline transition-all cursor-pointer px-4"
              onClick={() => window.location.href = item.path}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MenuOverlay
