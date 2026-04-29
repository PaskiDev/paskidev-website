/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useEffect, useRef, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGS } from '../i18n'
import { parsePath, DEFAULT_LANG } from '../seo/catalog'

const buildLangUrl = (pathname, targetLang) => {
  const { section, id } = parsePath(pathname)
  let sectionPath = ''
  if (section) sectionPath = id ? `${section}/${id}` : section
  if (targetLang === DEFAULT_LANG) return sectionPath ? `/${sectionPath}` : '/'
  return sectionPath ? `/${targetLang}/${sectionPath}` : `/${targetLang}`
}

const PROMPT = '> '
const HISTORY_LIMIT = 200

const Console = ({ api }) => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [lines, setLines] = useState([])
  const [history, setHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const inputRef = useRef(null)
  const logRef = useRef(null)

  // Show welcome line if the user hasn't typed anything yet (derived, no effect)
  const welcomeLine = { kind: 'sys', text: t('console.welcome') }
  const displayLines = lines.length === 0 ? [welcomeLine] : lines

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
      case 'help': {
        const lines = t('console.help', { returnObjects: true })
        if (Array.isArray(lines)) lines.forEach(l => append('out', l))
        break
      }
      case 'clear':
        setLines([])
        break
      case 'regenerate':
      case 'new':
        if (api?.regenerate) {
          api.regenerate()
          append('out', t('console.regenerated'))
        } else append('err', t('console.apiUnavailable'))
        break
      case 'system': {
        const type = (args[0] || '').toLowerCase()
        const target = type === 'random' || type === '' ? null : type
        if (api?.getCosmos && api.getCosmos() !== 'system') {
          api.setCosmos?.('system')
        }
        if (api?.setSystemType) {
          const ok = api.setSystemType(target)
          if (ok) append('out', t('console.systemSet', { type: target ?? 'random' }))
          else append('err', t('console.systemUnknown', { type }))
        } else append('err', t('console.apiUnavailable'))
        break
      }
      case 'cosmos': {
        const target = (args[0] || '').toLowerCase()
        if (!api?.setCosmos) { append('err', t('console.apiUnavailable')); break }
        if (target === '' || target === 'random' || target === 'system' || target === 'galaxy') {
          const ok = api.setCosmos(target === '' ? 'random' : target)
          if (ok) append('out', t('console.cosmosSet', { type: target || 'random' }))
          else append('err', t('console.cosmosUnknown', { type: target }))
        } else append('err', t('console.cosmosUnknown', { type: target }))
        break
      }
      case 'galaxy': {
        const type = (args[0] || '').toLowerCase()
        const target = type === 'random' || type === '' ? null : type
        if (api?.getCosmos && api.getCosmos() !== 'galaxy') {
          api.setCosmos?.('galaxy')
        }
        if (api?.setGalaxyType) {
          const ok = api.setGalaxyType(target)
          if (ok) append('out', t('console.galaxySet', { type: target ?? 'random' }))
          else append('err', t('console.galaxyUnknown', { type }))
        } else append('err', t('console.apiUnavailable'))
        break
      }
      case 'comet':
        if (api?.spawnComet) {
          api.spawnComet()
          append('out', t('console.cometIncoming'))
        } else append('err', t('console.apiUnavailable'))
        break
      case 'lang': {
        const code = (args[0] || '').toLowerCase()
        if (SUPPORTED_LANGS.includes(code)) {
          i18n.changeLanguage(code)
          navigate(buildLangUrl(pathname, code))
          append('out', t('console.langSet', { lang: code }))
        } else {
          append('err', t('console.langUnknown', { code }))
        }
        break
      }
      case 'status':
        if (api) {
          const cosmos = api.getCosmos?.() ?? 'system'
          append('out', t('console.statusCosmos', { type: cosmos }))
          if (cosmos === 'galaxy') {
            append('out', t('console.statusGalaxy', { type: api.getGalaxyType?.() ?? '?' }))
          } else {
            append('out', t('console.statusSystem', { type: api.getSystemType?.() ?? 'random' }))
            append('out', t('console.statusPlanets', { count: api.getPlanetCount?.() ?? '?' }))
          }
        } else append('err', t('console.apiUnavailable'))
        break
      default:
        append('err', t('console.unknownCommand', { name }))
    }
  }, [api, append, t, i18n, navigate, pathname])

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
          zIndex: 999984,
          height: 32,
          display: 'inline-flex',
          alignItems: 'center',
          padding: '0 14px',
          borderRadius: 999,
          fontSize: 12,
          fontFamily: 'monospace',
          color: 'rgba(255,255,255,0.85)',
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.18)',
          cursor: 'pointer',
          userSelect: 'none',
          boxSizing: 'border-box'
        }}
      >
        {t('console.openButton')}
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
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        gap: 8
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: 'rgba(255,255,255,0.5)'
          }} />
          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, letterSpacing: 1 }}>{t('console.title')}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)' }}>
            {t('console.toggleHint')}
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="close"
            style={{
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.6)',
              fontSize: 20,
              lineHeight: 1,
              cursor: 'pointer',
              padding: '0 4px',
              fontFamily: 'inherit'
            }}
          >
            ×
          </button>
        </div>
      </div>

      <div ref={logRef} style={{ flex: 1, overflowY: 'auto', padding: '8px 16px' }}>
        {displayLines.map((line, i) => {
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
          placeholder={t('console.placeholder')}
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
