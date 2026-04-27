/**
 * Copyright (c) 2026 PaskiDev
 * All rights reserved. This code is the proprietary property of PaskiDev.
 * Unauthorized copying, modification, distribution, or use is strictly prohibited.
 */

import { useState, useEffect } from 'react'
import { Github, Gitlab, Globe, Package, ExternalLink } from 'lucide-react'

const LINK_ICONS = {
  github: Github,
  gitlab: Gitlab,
  site: Globe,
  'crates.io': Package
}

const ABOUT_BODY = [
  { kind: 'h', text: 'Pasqual Peñalver Collado' },
  { kind: 'p', text: 'Lead Full Stack Developer based in Barcelona. ~5 years building high-performance web apps, distributed backends, blockchain systems and AI-powered dev workflows.' },
  { kind: 'p', text: 'I like working close to the metal — Rust, Go, Elixir — and shipping interfaces that feel alive. Lately I split my time between leading product engineering and writing developer tools that shape the way I work.' },

  { kind: 'h', text: 'experience' },
  { kind: 'list', items: [
    'Toucan.ink — Lead Full Stack Developer (2022–2026)',
    'Biorem — Full Stack Developer & Sysadmin (2024–2025)',
    'Ingelan — IAM Engineer (2023)',
    'Eurona Istar — Full Stack Developer (2022)',
    'Pukkas — Web Developer (2021–2022)'
  ] },

  { kind: 'h', text: 'frontend' },
  { kind: 'list', items: ['React, Next.js, Astro', 'TypeScript / JavaScript', 'TailwindCSS, Three.js, R3F'] },

  { kind: 'h', text: 'backend' },
  { kind: 'list', items: ['Go, Rust, Elixir / Phoenix', 'Python / FastAPI, Node.js', 'C / C++ / C# / .NET'] },

  { kind: 'h', text: 'data & infra' },
  { kind: 'list', items: ['PostgreSQL, MongoDB, SQL/PLSQL', 'Docker, AWS, GCP, CI/CD', 'PayloadCMS, Directus, Figma', 'REST · SOAP · WebSocket'] },

  { kind: 'h', text: 'ai' },
  { kind: 'list', items: ['Claude API, Claude Code, Ollama', 'Prompt engineering, agent workflows'] },

  { kind: 'h', text: 'languages' },
  { kind: 'list', items: ['Catalan (C2)', 'Spanish (C2)', 'English (B1)'] },

  { kind: 'h', text: 'links' },
  { kind: 'list', items: [
    { label: 'github.com/PaskiDev', href: 'https://github.com/PaskiDev' },
    { label: 'gitlab.com/PaskiDev', href: 'https://gitlab.com/PaskiDev' },
    { label: 'linkedin.com/in/pasqual-penalver', href: 'https://www.linkedin.com/in/pasqual-penalver/' },
    { label: 'paski@paski.dev', href: 'mailto:paski@paski.dev' }
  ] }
]

const DEVLOG_ENTRIES = [
  {
    id: 'building-paskidev',
    date: '2026-04-27',
    title: 'Building paskidev.com',
    excerpt: 'A landing page that pretends to be a universe. No routing, no scroll, no pages — just a single canvas you can talk to.',
    body: [
      { kind: 'p', text: 'I never wanted a normal portfolio. The idea of "click here to read about me, click there to see my projects" feels like a tiny museum nobody asked for. So I made the opposite — one page, one universe, no navigation.' },
      { kind: 'p', text: 'You land on a procedurally generated solar system. Single star, binary, tertiary — sometimes a neutron star throwing particle jets, sometimes a nebula drifting in the background. Every reload is a different sky. That is the whole point. The site is the project.' },
      { kind: 'h', text: 'the console' },
      { kind: 'p', text: 'Below the universe there is a glass-blur console. You can press a key, type "system tertiary", "comet", "regenerate" — and the world rearranges itself. It feels like talking to a tiny cosmos. Building it was the moment the site stopped being "a website" and became something I actually wanted to use.' },
      { kind: 'h', text: 'the drawers' },
      { kind: 'p', text: 'About, projects, devlog — they slide in from the right as frosted-glass drawers, never leaving the page. No router, no transitions between routes, no loading states. The universe keeps spinning behind everything you read.' },
      { kind: 'h', text: 'why bother' },
      { kind: 'p', text: 'Because most personal sites are templates with a name swapped in. This one is a place. If you came here, I want you to remember the sky and the typing thing — not a hero section with a parallax photo.' }
    ]
  },
  {
    id: 'gitorii',
    date: '2026-04-23',
    title: 'Gitorii — a human-first Git client',
    excerpt: 'A Git client written in Rust with simplified verbs, a built-in secret scanner, snapshots, and multi-platform mirroring.',
    body: [
      { kind: 'p', text: 'Git is brilliant and brutal. The data model is elegant, but the porcelain is a fossil museum: thirty years of accumulated commands, half of them named after the wrong layer of the system. Gitorii is my attempt to put a sane front-end in front of all of that, written in Rust, focused on the verbs you actually use.' },
      { kind: 'h', text: 'simplified commands' },
      { kind: 'p', text: 'Most workflows reduce to a handful of intents — save, sync, scan, snapshot. Gitorii exposes them as first-class commands ("torii save -am", "torii sync --push") and pushes the rest into subcommands you only see when you need them. The CLI is built around what people do, not what the underlying plumbing happens to be called.' },
      { kind: 'h', text: 'pre-commit secret scanner' },
      { kind: 'p', text: 'A staged-files scanner runs before every save. It catches the obvious leaks — API keys, JWTs, private key blocks — using a fast pattern set with very few false positives. It also runs on demand via "torii scan", which I use as a CI smoke test.' },
      { kind: 'h', text: 'snapshots' },
      { kind: 'p', text: 'Local snapshots are work-in-progress saves that never touch the index or remote. Useful when you want to bookmark a state mid-rebase or before a destructive operation. Restoring is a single command and there is no commit pollution.' },
      { kind: 'h', text: 'multi-platform mirroring' },
      { kind: 'p', text: 'A single "torii mirror" pushes to GitHub, GitLab, Codeberg and any private remote at once. I run open source on multiple platforms by default, and this kept me from writing the same shell script in every repo.' },
      { kind: 'h', text: 'tui' },
      { kind: 'p', text: 'There is also a full ratatui-based TUI ("torii tui") for interactive triage — staging, log walking, diff inspection, branch ops — when typing every flag stops making sense.' },
      { kind: 'h', text: 'where it is going' },
      { kind: 'p', text: 'Currently v0.3.1. Next milestones are richer history rewriting tools, an LSP-style integration for editors, and better hooks around the secret scanner so teams can extend the rule set without forking.' }
    ]
  },
  {
    id: 'gate',
    date: '2026-04-15',
    title: 'Gate — a DSL for VCS workflow automation',
    excerpt: 'Replacing Makefiles and CI/CD YAML with a small, readable language built around tasks, dependencies, and parallel execution.',
    body: [
      { kind: 'p', text: 'Every project I touch eventually grows a Makefile, a justfile, a couple of shell scripts and a CI YAML that all do roughly the same thing in different dialects. Gate is a small DSL whose only job is to describe these workflows once, locally and in CI, with the same syntax.' },
      { kind: 'h', text: 'task graph, not a script' },
      { kind: 'p', text: 'A Gate file declares tasks with explicit inputs, outputs and dependencies. The runtime builds a DAG and executes it — so independent tasks run in parallel automatically, and a single failure does not pull down work that would have succeeded. No Make-style fragile timestamp magic; the dependency graph is data.' },
      { kind: 'h', text: 'parallel by default' },
      { kind: 'p', text: 'Tasks with no shared dependencies run concurrently. The scheduler respects a configurable concurrency cap and streams output per task, prefixed and colored, so a parallel build still reads top-to-bottom in your terminal.' },
      { kind: 'h', text: 'multi-channel notifications' },
      { kind: 'p', text: 'Hooks for "on success" and "on failure" can fire to Slack, Discord, email, or a custom webhook. I use it to keep long-running release pipelines surfaced in the right channel without writing yet another notify.sh.' },
      { kind: 'h', text: 'why a DSL and not yaml' },
      { kind: 'p', text: 'YAML lies — it looks structured until you need conditionals, loops or expressions. Then you end up with templating in strings. A DSL with real expressions, types and a parser that gives proper errors is, in my experience, less code overall and dramatically easier to debug.' },
      { kind: 'h', text: 'status' },
      { kind: 'p', text: 'v0.1.0 on crates.io as "gate-lang". Core scheduler is stable; the standard library of tasks and CI integrations is still growing. Pairs naturally with Gitorii but works on any repo.' }
    ]
  }
]

const PROJECTS = [
  {
    title: 'Gitorii',
    description: 'A human-first Git client written in Rust. Simplified commands, pre-commit secret scanner, local snapshots, multi-platform mirroring and a full TUI. Currently v0.3.1.',
    tags: ['rust', 'cli', 'tui', 'git'],
    links: [
      { label: 'site', href: 'https://gitorii.com' },
      { label: 'github', href: 'https://github.com/paskidev/gitorii' },
      { label: 'gitlab', href: 'https://gitlab.com/paskidev/gitorii' },
      { label: 'crates.io', href: 'https://crates.io/crates/gitorii' }
    ]
  },
  {
    title: 'Gate',
    description: 'A DSL for version-control workflow automation. Replaces Makefiles and CI/CD YAML with readable syntax. Supports parallel execution and multi-channel notifications. v0.1.0.',
    tags: ['rust', 'dsl', 'ci/cd'],
    links: [
      { label: 'github', href: 'https://github.com/paskidev/gate' },
      { label: 'gitlab', href: 'https://gitlab.com/paskidev/gate' },
      { label: 'crates.io', href: 'https://crates.io/crates/gate-lang' }
    ]
  },
  {
    title: 'paskidev.com',
    description: 'This site. A 3D solar system you can talk to. Procedural systems, a glass console, and frosted side drawers — all in one page that never reloads.',
    tags: ['react', 'three.js', 'r3f', 'vite'],
    links: [
      { label: 'github', href: 'https://github.com/paskidev/paskidev-website' },
      { label: 'gitlab', href: 'https://gitlab.com/paskidev/paskidev-website' }
    ]
  }
]

const SECTIONS = [
  { id: 'about', label: 'about me' },
  { id: 'devlog', label: 'devlog' },
  { id: 'projects', label: 'projects' }
]

const Menu = () => {
  const [active, setActive] = useState(null)
  const [devlogId, setDevlogId] = useState(null)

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

  const selectedEntry = devlogId ? DEVLOG_ENTRIES.find(e => e.id === devlogId) : null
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
        {SECTIONS.map(section => (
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
        title={active ? SECTIONS.find(s => s.id === active)?.label : ''}
        onClose={close}
      >
        {active === 'about' && <AboutBody body={ABOUT_BODY} />}
        {active === 'devlog' && (
          selectedEntry
            ? <DevlogArticle entry={selectedEntry} onBack={() => setDevlogId(null)} />
            : <DevlogList entries={DEVLOG_ENTRIES} onSelect={setDevlogId} />
        )}
        {active === 'projects' && <ProjectsBody projects={PROJECTS} />}
      </Drawer>
    </>
  )
}

const NavButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: '6px 12px',
      borderRadius: 6,
      fontSize: 12,
      fontFamily: 'monospace',
      color: '#fff',
      background: active ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.06)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.18)',
      cursor: 'pointer',
      userSelect: 'none'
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

const DevlogList = ({ entries, onSelect }) => {
  const sorted = [...entries].sort((a, b) => b.date.localeCompare(a.date))
  return (
  <div>
    {sorted.length === 0 && (
      <p style={{ color: 'rgba(255,255,255,0.5)' }}>nothing logged yet.</p>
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

const DevlogArticle = ({ entry, onBack }) => (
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
      ← back to devlog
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

const ProjectsBody = ({ projects }) => (
  <div>
    {projects.length === 0 && (
      <p style={{ color: 'rgba(255,255,255,0.5)' }}>no projects yet.</p>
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
