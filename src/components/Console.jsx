/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useEffect, useRef, useCallback } from 'react'

const PROMPT = '> '
const HISTORY_LIMIT = 200

const Console = ({ api }) => {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [lines, setLines] = useState(() => [
    { kind: 'sys', text: 'paskidev console — type "help" for commands' }
  ])
  const [history, setHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const inputRef = useRef(null)
  const logRef = useRef(null)

  const append = useCallback((kind, text) => {
    setLines(prev => {
      const next = [...prev, { kind, text }]
      return next.length > HISTORY_LIMIT ? next.slice(-HISTORY_LIMIT) : next
    })
  }, [])

  const runCommand = useCallback((raw) => {
    const cmd = raw.trim()
    if (!cmd) return
    append('cmd', PROMPT + cmd)
    setHistory(prev => [...prev.slice(-49), cmd])
    setHistoryIdx(-1)

    const [name, ...args] = cmd.split(/\s+/)
    switch (name.toLowerCase()) {
      case 'help':
        append('out', 'commands:')
        append('out', '  help               show this list')
        append('out', '  clear              clear log')
        append('out', '  regenerate | new   new random system')
        append('out', '  system <type>      single | binary | tertiary | random')
        append('out', '  comet              spawn comet now')
        append('out', '  status             current system info')
        break
      case 'clear':
        setLines([])
        break
      case 'regenerate':
      case 'new':
        if (api?.regenerate) {
          api.regenerate()
          append('out', 'system regenerated')
        } else append('err', 'api unavailable')
        break
      case 'system': {
        const type = (args[0] || '').toLowerCase()
        const target = type === 'random' || type === '' ? null : type
        if (api?.setSystemType) {
          const ok = api.setSystemType(target)
          if (ok) append('out', `system type → ${target ?? 'random'}`)
          else append('err', `unknown type: ${type} (use single|binary|tertiary|random)`)
        } else append('err', 'api unavailable')
        break
      }
      case 'comet':
        if (api?.spawnComet) {
          api.spawnComet()
          append('out', 'comet incoming')
        } else append('err', 'api unavailable')
        break
      case 'status':
        if (api) {
          append('out', `system: ${api.getSystemType?.() ?? 'random'}`)
          append('out', `planets: ${api.getPlanetCount?.() ?? '?'}`)
        } else append('err', 'api unavailable')
        break
      default:
        append('err', `unknown command: ${name}. type "help".`)
    }
  }, [api, append])

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName
      const inField = tag === 'INPUT' || tag === 'TEXTAREA'
      const consoleInputFocused = inField && inputRef.current && e.target === inputRef.current

      const isToggleKey =
        e.code === 'Backquote' ||
        e.code === 'IntlBackslash' ||
        e.key === '`' ||
        e.key === 'º' ||
        e.key === 'ª' ||
        e.key === '\\' ||
        (e.ctrlKey && e.key === '\\')

      if (isToggleKey && (!inField || consoleInputFocused)) {
        e.preventDefault()
        setOpen(o => !o)
        return
      }
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Focus input when opening
  useEffect(() => {
    if (open) {
      const id = requestAnimationFrame(() => inputRef.current?.focus())
      return () => cancelAnimationFrame(id)
    }
  }, [open])

  // Scroll log to bottom on new lines
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [lines])

  const onSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const next = historyIdx < 0 ? history.length - 1 : Math.max(0, historyIdx - 1)
      setHistoryIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx < 0) return
      const next = historyIdx + 1
      if (next >= history.length) {
        setHistoryIdx(-1)
        setInput('')
      } else {
        setHistoryIdx(next)
        setInput(history[next])
      }
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          position: 'fixed',
          bottom: 12,
          left: 12,
          zIndex: 999999,
          padding: '6px 12px',
          borderRadius: 6,
          fontSize: 12,
          fontFamily: 'monospace',
          color: 'rgba(255,255,255,0.85)',
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.18)',
          cursor: 'pointer',
          userSelect: 'none'
        }}
      >
        open console (º / `)
      </button>
    )
  }

  const baseText = { color: '#fff', fontFamily: 'monospace', fontSize: 13 }

  return (
    <div
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        height: '40vh',
        zIndex: 999999,
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(10, 12, 20, 0.25)',
        backdropFilter: 'blur(18px) saturate(150%)',
        WebkitBackdropFilter: 'blur(18px) saturate(150%)',
        borderTop: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 -12px 40px rgba(0,0,0,0.5)',
        ...baseText
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '8px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: 'rgba(255,255,255,0.5)'
          }} />
          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, letterSpacing: 1 }}>console</span>
        </div>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)' }}>
          º / ` toggle  ·  esc close
        </div>
      </div>

      <div ref={logRef} style={{ flex: 1, overflowY: 'auto', padding: '8px 16px' }}>
        {lines.map((line, i) => {
          const color =
            line.kind === 'cmd' ? '#fff'
            : line.kind === 'err' ? '#f87171'
            : line.kind === 'sys' ? '#67e8f9'
            : 'rgba(255,255,255,0.8)'
          return (
            <div key={i} style={{ color, whiteSpace: 'pre-wrap', wordBreak: 'break-word', lineHeight: 1.5 }}>
              {line.text}
            </div>
          )
        })}
      </div>

      <form
        onSubmit={onSubmit}
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '8px 16px',
          borderTop: '1px solid rgba(255,255,255,0.1)'
        }}
      >
        <span style={{ color: 'rgba(255,255,255,0.85)', marginRight: 8, userSelect: 'none' }}>{PROMPT}</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          placeholder="type command…"
          style={{
            flex: 1,
            background: 'transparent',
            outline: 'none',
            border: 'none',
            color: '#fff',
            fontFamily: 'monospace',
            fontSize: 13,
            caretColor: 'rgba(255,255,255,0.85)'
          }}
        />
      </form>
    </div>
  )
}

export default Console
