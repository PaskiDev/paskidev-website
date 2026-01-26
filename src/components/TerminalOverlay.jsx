/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useRef, useEffect } from 'react'

const TerminalOverlay = () => {
  const [position, setPosition] = useState({ x: 20, y: window.innerHeight - 340 })
  const [normalPosition, setNormalPosition] = useState({ x: 20, y: window.innerHeight - 340 })
  const [isMinimized, setIsMinimized] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [history, setHistory] = useState([
    'PaskiDev Terminal v2.0 - Interactive Interface',
    'Type "help" for commands',
    ''
  ])
  const [currentInput, setCurrentInput] = useState('')
  
  const terminalRef = useRef(null)

  const handleMouseDown = (e) => {
    if (isMinimized) return
    const rect = terminalRef.current.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
    setIsDragging(true)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    
    const windowWidth = isMinimized ? 200 : 500
    const windowHeight = isMinimized ? 40 : 300
    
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

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!currentInput.trim()) return

    const newHistory = [
      ...history,
      `user@paskidev:~$ ${currentInput}`,
      processCommand(currentInput),
      ''
    ]
    setHistory(newHistory)
    setCurrentInput('')
  }

  const processCommand = (cmd) => {
    const command = cmd.toLowerCase().trim()
    switch (command) {
      case 'help':
        return 'Available commands: help, clear, about, projects, skills, contact'
      case 'clear':
        setHistory(['Terminal cleared', ''])
        return ''
      case 'about':
        return 'PaskiDev - Full Stack Developer building amazing web experiences'
      case 'projects':
        return 'Current project: 3D Solar System with glassmorphism overlays'
      case 'skills':
        return 'React, Three.js, TypeScript, Node.js, Python, 3D Graphics'
      case 'contact':
        return 'Email: contact@paskidev.com | GitHub: github.com/paskidev'
      default:
        return `bash: ${command}: command not found`
    }
  }

  const toggleMinimize = () => {
    if (isMinimized) {
      // Restore to normal position
      setPosition(normalPosition)
      setIsMinimized(false)
    } else {
      // Save current position and minimize to bottom left
      setNormalPosition(position)
      setPosition({ x: 20, y: window.innerHeight - 60 })
      setIsMinimized(true)
    }
  }

  return (
    <div
      ref={terminalRef}
      className="fixed glass-panel"
      style={{
        left: position.x,
        top: position.y,
        width: isMinimized ? 200 : 500,
        height: isMinimized ? 40 : 300,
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
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 text-sm font-mono">Terminal</span>
        </div>
        <button
          onClick={toggleMinimize}
          className="text-green-400 hover:text-white text-lg leading-none"
        >
          {isMinimized ? '□' : '_'}
        </button>
      </div>

      {/* Terminal Content */}
      {!isMinimized && (
        <div className="p-4 font-mono text-sm text-green-400 bg-black/60 h-full overflow-hidden">
          <div className="h-3/4 overflow-y-auto mb-4">
            {history.map((line, i) => (
              <div key={i} className="mb-1">
                {line}
              </div>
            ))}
          </div>
          
          <form onSubmit={handleSubmit} className="flex items-center">
            <span className="mr-2">user@paskidev:~$</span>
            <input
              type="text"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              className="flex-1 bg-transparent outline-none text-green-400"
              autoFocus
            />
          </form>
        </div>
      )}
    </div>
  )
}

export default TerminalOverlay
