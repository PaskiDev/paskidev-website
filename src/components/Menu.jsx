/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Github, Gitlab, Globe, Package, ExternalLink, Menu as MenuIcon, X } from 'lucide-react'
import { useIsMobile } from '../hooks/useIsMobile'
import { SUPPORTED_LANGS } from '../i18n'
import { parsePath as parseSeoPath, DEFAULT_LANG } from '../seo/catalog'

const buildLangSwitchUrl = (pathname, targetLang) => {
  const { section, id } = parseSeoPath(pathname)
  let sectionPath = ''
  if (section) sectionPath = id ? `${section}/${id}` : section
  if (targetLang === DEFAULT_LANG) return sectionPath ? `/${sectionPath}` : '/'
  return sectionPath ? `/${targetLang}/${sectionPath}` : `/${targetLang}`
}

const LANG_LABELS = { en: 'EN', es: 'ES', ja: 'JA', ca: 'CA', zh: 'ZH', ar: 'AR', uk: 'UK' }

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
  ],
  'cv-generator': [
    { label: 'github', href: 'https://github.com/paskidev/cv-generator' },
    { label: 'gitlab', href: 'https://gitlab.com/paskidev/cv-generator' }
  ],
  svitrio: [
    { label: 'site', href: 'https://syrakon.com' }
  ]
}

// Devlog dates also stable across languages
const DEVLOG_DATES = {
  'gitorii-mit-apache': '2026-06-01',
  'svitrio-gate-go-billing': '2026-05-31',
  'gitorii-pipelines': '2026-05-20',
  'svitrio': '2026-05-16',
  'building-paskidev': '2026-04-27',
  'gitorii': '2026-04-23',
  'gitorii-0-5': '2026-04-28',
  'gate': '2026-04-15',
  'cv-generator': '2026-04-29'
}

// Map devlog id → project id (for "view project" link at end of articles)
const DEVLOG_TO_PROJECT = {
  'gitorii-pipelines': 'gitorii',
  'svitrio': 'svitrio',
  'building-paskidev': 'paskidev',
  'gitorii': 'gitorii',
  'gitorii-0-5': 'gitorii',
  'gate': 'gate',
  'cv-generator': 'cv-generator'
}


// Parse pathname → { section, id } for /about, /devlog[/:id], /projects[/:id]
const Menu = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { lang: routeLang, section: active, id: routeId } = parseSeoPath(pathname)
  // Section paths are prefixed with the current lang (empty when default lang)
  const langPrefix = routeLang === DEFAULT_LANG ? '' : `/${routeLang}`
  const navTo = (section, id) => {
    if (!section) return navigate(langPrefix || '/')
    const tail = id ? `/${section}/${id}` : `/${section}`
    navigate(`${langPrefix}${tail}`)
  }
  const isMobile = useIsMobile()
  const [hamburgerOpen, setHamburgerOpen] = useState(false)
  const currentLang = (i18n.resolvedLanguage || i18n.language || 'en').split('-')[0]

  const sections = [
    { id: 'about', label: t('nav.about') },
    { id: 'devlog', label: t('nav.devlog') },
    { id: 'projects', label: t('nav.projects') }
  ]

  const aboutBody = t('about.body', { returnObjects: true }) || []
  const devlogEntries = ((t('devlog.entries', { returnObjects: true }) || [])).map(e => ({
    ...e,
    date: e.date ?? DEVLOG_DATES[e.id] ?? ''
  }))
  const projectsItems = ((t('projects.items', { returnObjects: true }) || [])).map(p => ({
    ...p,
    links: PROJECT_LINKS[p.id] || []
  }))

  const devlogId = active === 'devlog' ? routeId : null
  const projectId = active === 'projects' ? routeId : null

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (devlogId || projectId) navTo(active)
      else if (active) navTo(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, devlogId, projectId])

  const toggle = (id) => {
    setHamburgerOpen(false)
    if (active === id) navTo(null)
    else navTo(id)
  }
  const close = () => {
    if (devlogId || projectId) navTo(active)
    else navTo(null)
  }
  const selectDevlog = (id) => navTo('devlog', id)
  const backToDevlog = () => navTo('devlog')
  const selectProject = (id) => navTo('projects', id)
  const backToProjects = () => navTo('projects')

  const selectedEntry = devlogId ? devlogEntries.find(e => e.id === devlogId) : null
  const selectedProject = projectId ? projectsItems.find(p => p.id === projectId) : null
  const expanded = (active === 'devlog' && selectedEntry !== null) || (active === 'projects' && selectedProject !== null)

  return (
    <>
      {/* Top-right: nav buttons (desktop) or hamburger + overlay (mobile) */}
      {!isMobile ? (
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
      ) : (
        <>
          <button
            aria-label="menu"
            onClick={() => setHamburgerOpen(o => !o)}
            style={{
              position: 'fixed',
              top: 12,
              right: 12,
              zIndex: 999991,
              width: 40,
              height: 40,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 999,
              background: hamburgerOpen ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            {hamburgerOpen ? <X size={18} /> : <MenuIcon size={18} />}
          </button>

          {hamburgerOpen && (
            <div
              onClick={() => setHamburgerOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 999989,
                background: 'rgba(0,0,0,0.5)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)'
              }}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: 'absolute',
                  top: 64,
                  right: 12,
                  left: 12,
                  padding: 12,
                  borderRadius: 12,
                  background: 'rgba(10, 12, 20, 0.65)',
                  backdropFilter: 'blur(18px) saturate(150%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(150%)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  fontFamily: 'monospace'
                }}
              >
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => toggle(section.id)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      textAlign: 'left',
                      borderRadius: 8,
                      fontSize: 14,
                      color: '#fff',
                      background: active === section.id ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      cursor: 'pointer',
                      fontFamily: 'inherit'
                    }}
                  >
                    {section.label}
                  </button>
                ))}

                <div style={{
                  marginTop: 4,
                  paddingTop: 12,
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 6
                }}>
                  {SUPPORTED_LANGS.map(code => {
                    const isActive = code === currentLang
                    return (
                      <button
                        key={code}
                        onClick={() => {
                          i18n.changeLanguage(code)
                          navigate(buildLangSwitchUrl(pathname, code))
                          setHamburgerOpen(false)
                        }}
                        style={{
                          padding: '6px 12px',
                          borderRadius: 999,
                          fontSize: 11,
                          letterSpacing: 1,
                          color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                          background: isActive ? 'rgba(255,255,255,0.18)' : 'transparent',
                          border: '1px solid rgba(255,255,255,0.18)',
                          cursor: 'pointer',
                          fontFamily: 'inherit'
                        }}
                      >
                        {LANG_LABELS[code] ?? code.toUpperCase()}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </>
      )}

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
            ? <DevlogArticle
                entry={selectedEntry}
                onBack={backToDevlog}
                backLabel={t('nav.backToDevlog')}
                projectId={DEVLOG_TO_PROJECT[selectedEntry.id]}
                hasProject={projectsItems.some(p => p.id === DEVLOG_TO_PROJECT[selectedEntry.id])}
                onGoToProject={selectProject}
                viewProjectLabel={t('nav.viewProject')}
              />
            : <DevlogList entries={devlogEntries} onSelect={selectDevlog} emptyLabel={t('devlog.empty')} />
        )}
        {active === 'projects' && (
          selectedProject
            ? <ProjectArticle project={selectedProject} onBack={backToProjects} backLabel={t('nav.backToProjects')} />
            : <ProjectsBody projects={projectsItems} emptyLabel={t('projects.empty')} onSelect={selectProject} />
        )}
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
  const isMobile = useIsMobile()
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        width: isMobile ? '100vw' : (expanded ? '60vw' : '40vw'),
        maxWidth: isMobile ? '100vw' : (expanded ? 860 : 560),
        minWidth: isMobile ? '100vw' : 320,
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

const DevlogArticle = ({ entry, onBack, backLabel, projectId, hasProject, onGoToProject, viewProjectLabel }) => (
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
    {hasProject && projectId && (
      <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <button
          onClick={() => onGoToProject(projectId)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            padding: '6px 14px',
            borderRadius: 999,
            color: '#fff',
            background: 'rgba(255,255,255,0.16)',
            border: '1px solid rgba(255,255,255,0.32)',
            cursor: 'pointer',
            fontFamily: 'inherit',
            letterSpacing: 0.5,
            fontWeight: 500
          }}
        >
          <ExternalLink size={12} strokeWidth={2} />
          {viewProjectLabel}
        </button>
      </div>
    )}
  </div>
)

const Tags = ({ tags }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
    {tags.map((tag, j) => (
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
)

const ProjectLinks = ({ links }) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {links.map(link => {
      const Icon = LINK_ICONS[link.label] || ExternalLink
      return (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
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
)

const ProjectsBody = ({ projects, emptyLabel, onSelect }) => (
  <div>
    {projects.length === 0 && (
      <p style={{ color: 'rgba(255,255,255,0.5)' }}>{emptyLabel}</p>
    )}
    {projects.map((p, i) => (
      <button
        key={p.id || i}
        onClick={() => onSelect?.(p.id)}
        style={{
          display: 'block',
          width: '100%',
          textAlign: 'left',
          background: 'transparent',
          border: 'none',
          padding: '14px 0',
          marginBottom: 8,
          borderBottom: i < projects.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
          color: 'inherit',
          cursor: 'pointer',
          fontFamily: 'inherit'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
      >
        <h4 style={{ color: '#fff', fontSize: 16, margin: '0 0 6px', fontWeight: 600 }}>
          {p.title}
        </h4>
        {p.tags?.length > 0 && <Tags tags={p.tags} />}
        <p style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 10px' }}>
          {p.description}
        </p>
        {p.links?.length > 0 && <ProjectLinks links={p.links} />}
      </button>
    ))}
  </div>
)

const ProjectArticle = ({ project, onBack, backLabel }) => (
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
    <h2 style={{ color: '#fff', fontSize: 22, margin: '0 0 12px', fontWeight: 600, lineHeight: 1.3 }}>
      {project.title}
    </h2>
    {project.tags?.length > 0 && <Tags tags={project.tags} />}
    <p style={{ color: 'rgba(255,255,255,0.85)', margin: '0 0 16px', lineHeight: 1.7 }}>
      {project.description}
    </p>
    {project.links?.length > 0 && <ProjectLinks links={project.links} />}
  </div>
)

export default Menu
