/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useRef, useEffect } from 'react'

const LogoOverlay = () => {
  const [position, setPosition] = useState({ x: 20, y: 20 })
  const [normalPosition, setNormalPosition] = useState({ x: 20, y: 20 })
  const [isMinimized, setIsMinimized] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [currentTime, setCurrentTime] = useState(new Date())
  const [animationPhase, setAnimationPhase] = useState(0)
  
  const logoRef = useRef(null)

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Logo animation cycle
  useEffect(() => {
    const animationTimer = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 3)
    }, 2000)
    return () => clearInterval(animationTimer)
  }, [])

  const handleMouseDown = (e) => {
    if (isMinimized) return
    const rect = logoRef.current.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
    setIsDragging(true)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    
    const windowWidth = isMinimized ? 200 : 260
    const windowHeight = isMinimized ? 40 : 200
    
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

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getAnimatedIcon = () => {
    const icons = ['💻', '🚀', '⭐']
    return icons[animationPhase]
  }

  const getTagline = () => {
    const taglines = [
      '< Full Stack Developer />',
      '🚀 Space Explorer',
      '✨ Digital Creator'
    ]
    return taglines[animationPhase]
  }

  const toggleMinimize = () => {
    if (isMinimized) {
      // Restore to normal position
      setPosition(normalPosition)
      setIsMinimized(false)
    } else {
      // Save current position and minimize to top left
      setNormalPosition(position)
      setPosition({ x: 20, y: 20 })
      setIsMinimized(true)
    }
  }

  return (
    <div
      ref={logoRef}
      className="fixed glass-panel"
      style={{
        left: position.x,
        top: position.y,
        width: isMinimized ? 200 : 260,
        height: isMinimized ? 40 : 200,
        zIndex: 10000,
        transition: isMinimized ? 'all 0.3s ease' : 'none'
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between p-3 cursor-move"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse"></div>
          <span className="text-white text-sm font-medium">PaskiDev</span>
        </div>
        <button
          onClick={toggleMinimize}
          className="text-white hover:text-purple-400 text-lg leading-none"
        >
          {isMinimized ? '□' : '_'}
        </button>
      </div>

      {/* Logo Content */}
      {!isMinimized && (
        <div className="p-4 h-full flex flex-col items-center justify-center text-center text-white">
          {/* Animated Icon */}
          <div className="text-4xl mb-4 transition-all duration-500 transform hover:scale-110">
            {getAnimatedIcon()}
          </div>

          {/* Logo Title */}
          <div className="text-2xl font-bold mb-2 text-shadow">
            PaskiDev
          </div>
          
          {/* Subtitle with animation */}
          <div className="text-sm opacity-80 mb-6">
            {getTagline()}
          </div>

          {/* System Clock */}
          <div className="border-t border-white/20 pt-4 mt-auto w-full">
            <div className="font-mono text-lg mb-1">
              {formatTime(currentTime)}
            </div>
            <div className="text-white/70 text-xs">
              {formatDate(currentTime)}
            </div>
          </div>

          {/* Status indicator */}
          <div className="flex items-center justify-center mt-3 space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white/60 text-xs">System Online</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default LogoOverlay
