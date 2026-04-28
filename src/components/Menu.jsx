/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Github, Gitlab, Globe, Package, ExternalLink } from 'lucide-react'

const LINK_ICONS = {
  github: Github,
  gitlab: Gitlab,
  site: Globe,
  'crates.io': Package
}

// Project links keyed by project id — never translated, shared across languages
const PROJECT_LINKS = {
  gitorii: [
    { label: 'site', href: 'https://gitorii.com' },
    { label: 'github', href: 'https://github.com/paskidev/gitorii' },
    { label: 'gitlab', href: 'https://gitlab.com/paskidev/gitorii' },
    { label: 'crates.io', href: 'https://crates.io/crates/gitorii' }
  ],
  gate: [
    { label: 'github', href: 'https://github.com/paskidev/gate' },
    { label: 'gitlab', href: 'https://gitlab.com/paskidev/gate' },
    { label: 'crates.io', href: 'https://crates.io/crates/gate-lang' }
  ],
  paskidev: [
    { label: 'github', href: 'https://github.com/paskidev/paskidev-website' },
    { label: 'gitlab', href: 'https://gitlab.com/paskidev/paskidev-website' }
  ]
}

// Devlog dates also stable across languages
const DEVLOG_DATES = {
  'building-paskidev': '2026-04-27',
  'gitorii': '2026-04-23',
  'gate': '2026-04-15'
}


const Menu = () => {
  const { t } = useTranslation()
  const [active, setActive] = useState(null)
  const [devlogId, setDevlogId] = useState(null)

  const sections = [
    { id: 'about', label: t('nav.about') },
    { id: 'devlog', label: t('nav.devlog') },
    { id: 'projects', label: t('nav.projects') }
  ]

  const aboutBody = t('about.body', { returnObjects: true }) || []
  const devlogEntries = ((t('devlog.entries', { returnObjects: true }) || [])).map(e => ({
    ...e,
    date: DEVLOG_DATES[e.id] ?? ''
  }))
  const projectsItems = ((t('projects.items', { returnObjects: true }) || [])).map(p => ({
    ...p,
    links: PROJECT_LINKS[p.id] || []
  }))

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (devlogId) setDevlogId(null)
      else if (active) setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, devlogId])

  const toggle = (id) => {
    setDevlogId(null)
    setActive(prev => (prev === id ? null : id))
  }
  const close = () => {
    if (devlogId) {
      setDevlogId(null)
      return
    }
    setActive(null)
  }

  const selectedEntry = devlogId ? devlogEntries.find(e => e.id === devlogId) : null
  const expanded = active === 'devlog' && selectedEntry !== null

  return (
    <>
      {/* Top-right action buttons */}
      <div
        style={{
          position: 'fixed',
          top: 12,
          right: 12,
          zIndex: 999990,
          display: 'flex',
          gap: 8
        }}
      >
        {sections.map(section => (
          <NavButton
            key={section.id}
            label={section.label}
            active={active === section.id}
            onClick={() => toggle(section.id)}
          />
        ))}
      </div>

      {/* Side drawer */}
      <Drawer
        open={active !== null}
        expanded={expanded}
        title={active ? sections.find(s => s.id === active)?.label : ''}
        onClose={close}
      >
        {active === 'about' && <AboutBody body={aboutBody} />}
        {active === 'devlog' && (
          selectedEntry
            ? <DevlogArticle entry={selectedEntry} onBack={() => setDevlogId(null)} backLabel={t('nav.backToDevlog')} />
            : <DevlogList entries={devlogEntries} onSelect={setDevlogId} emptyLabel={t('devlog.empty')} />
        )}
        {active === 'projects' && <ProjectsBody projects={projectsItems} emptyLabel={t('projects.empty')} />}
      </Drawer>
    </>
  )
}

const NavButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      height: 32,
      display: 'inline-flex',
      alignItems: 'center',
      padding: '0 14px',
      borderRadius: 999,
      fontSize: 12,
      fontFamily: 'monospace',
      color: '#fff',
      background: active ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.18)',
      cursor: 'pointer',
      userSelect: 'none',
      boxSizing: 'border-box',
      whiteSpace: 'nowrap'
    }}
  >
    {label}
  </button>
)

const Drawer = ({ open, expanded = false, title, onClose, children }) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: expanded ? '60vw' : '40vw',
        maxWidth: expanded ? 860 : 560,
        minWidth: 320,
        zIndex: 999992,
        display: 'flex',
        flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.28s ease-out, width 0.28s ease-out, max-width 0.28s ease-out',
        fontFamily: 'monospace',
        color: '#fff',
        background: 'rgba(10, 12, 20, 0.25)',
        backdropFilter: 'blur(18px) saturate(150%)',
        WebkitBackdropFilter: 'blur(18px) saturate(150%)',
        borderLeft: '1px solid rgba(255,255,255,0.18)',
        boxShadow: open ? '-12px 0 40px rgba(0,0,0,0.5)' : 'none',
        pointerEvents: open ? 'auto' : 'none'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: 'rgba(255,255,255,0.5)'
          }} />
          <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 13, letterSpacing: 1 }}>{title}</span>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.6)',
            fontSize: 18,
            lineHeight: 1,
            cursor: 'pointer',
            padding: '0 6px'
          }}
          aria-label="close"
        >
          ×
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px', fontSize: 14, lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  )
}

const AboutBody = ({ body }) => (
  <div>
    {body.map((node, i) => {
      if (node.kind === 'h') {
        return (
          <h3 key={i} style={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: 12,
            letterSpacing: 2,
            textTransform: 'uppercase',
            margin: '18px 0 8px',
            fontWeight: 500
          }}>
            {node.text}
          </h3>
        )
      }
      if (node.kind === 'p') {
        return (
          <p key={i} style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 10px' }}>
            {node.text}
          </p>
        )
      }
      if (node.kind === 'list') {
        return (
          <ul key={i} style={{ paddingLeft: 18, margin: '0 0 10px', color: 'rgba(255,255,255,0.8)' }}>
            {node.items.map((it, j) => {
              if (typeof it === 'object' && it.href) {
                return (
                  <li key={j} style={{ marginBottom: 4 }}>
                    <a
                      href={it.href}
                      target={it.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noreferrer"
                      style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'underline', textUnderlineOffset: 3 }}
                    >
                      {it.label}
                    </a>
                  </li>
                )
              }
              return <li key={j} style={{ marginBottom: 4 }}>{it}</li>
            })}
          </ul>
        )
      }
      return null
    })}
  </div>
)

const DevlogList = ({ entries, onSelect, emptyLabel }) => {
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date))
  return (
  <div>
    {sorted.length === 0 && (
      <p style={{ color: 'rgba(255,255,255,0.5)' }}>{emptyLabel}</p>
    )}
    {sorted.map((entry, i) => (
      <button
        key={entry.id}
        onClick={() => onSelect(entry.id)}
        style={{
          display: 'block',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          padding: '14px 0',
          borderBottom: i < sorted.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
          color: 'inherit',
          cursor: 'pointer',
          fontFamily: 'inherit'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
      >
        <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: 1.5, marginBottom: 4 }}>
          {entry.date}
        </div>
        <h4 style={{ color: '#fff', fontSize: 16, margin: '0 0 6px', fontWeight: 600 }}>
          {entry.title}
        </h4>
        <p style={{ color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: 13 }}>
          {entry.excerpt}
        </p>
      </button>
    ))}
  </div>
  )
}

const DevlogArticle = ({ entry, onBack, backLabel }) => (
  <div>
    <button
      onClick={onBack}
      style={{
        background: 'transparent',
        border: 'none',
        color: 'rgba(255,255,255,0.7)',
        cursor: 'pointer',
        padding: '0 0 16px',
        fontSize: 12,
        fontFamily: 'inherit',
        letterSpacing: 1
      }}
    >
      {backLabel}
    </button>
    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, letterSpacing: 1.5, marginBottom: 6 }}>
      {entry.date}
    </div>
    <h2 style={{ color: '#fff', fontSize: 22, margin: '0 0 18px', fontWeight: 600, lineHeight: 1.3 }}>
      {entry.title}
    </h2>
    {entry.body.map((node, i) => {
      if (node.kind === 'h') {
        return (
          <h3 key={i} style={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: 12,
            letterSpacing: 2,
            textTransform: 'uppercase',
            margin: '22px 0 8px',
            fontWeight: 500
          }}>
            {node.text}
          </h3>
        )
      }
      if (node.kind === 'p') {
        return (
          <p key={i} style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 12px', lineHeight: 1.7 }}>
            {node.text}
          </p>
        )
      }
      return null
    })}
  </div>
)

const ProjectsBody = ({ projects, emptyLabel }) => (
  <div>
    {projects.length === 0 && (
      <p style={{ color: 'rgba(255,255,255,0.5)' }}>{emptyLabel}</p>
    )}
    {projects.map((p, i) => (
      <article key={i} style={{
        marginBottom: 24,
        paddingBottom: 16,
        borderBottom: i < projects.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none'
      }}>
        <h4 style={{ color: '#fff', fontSize: 16, margin: '0 0 6px', fontWeight: 600 }}>
          {p.title}
        </h4>
        {p.tags?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
            {p.tags.map((tag, j) => (
              <span key={j} style={{
                fontSize: 10,
                padding: '2px 8px',
                borderRadius: 999,
                color: 'rgba(255,255,255,0.7)',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.18)',
                letterSpacing: 0.5
              }}>
                {tag}
              </span>
            ))}
          </div>
        )}
        <p style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 10px' }}>
          {p.description}
        </p>
        {p.links?.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {p.links.map(link => {
              const Icon = LINK_ICONS[link.label] || ExternalLink
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    padding: '4px 10px',
                    borderRadius: 999,
                    color: '#fff',
                    background: 'rgba(255,255,255,0.16)',
                    border: '1px solid rgba(255,255,255,0.32)',
                    textDecoration: 'none',
                    letterSpacing: 0.5,
                    fontWeight: 500
                  }}
                >
                  <Icon size={12} strokeWidth={2} />
                  {link.label}
                </a>
              )
            })}
          </div>
        )}
      </article>
    ))}
  </div>
)

export default Menu
