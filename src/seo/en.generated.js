/**
 * GENERATED FILE — do not edit by hand.
 * English SEO catalog pulled from the svitrio CMS (https://paskidev-api.svitrio.com, project "web").
 * Regenerate with: bun scripts/fetch-cms.mjs
 */
export const SITE_EN = {
  "name": "PaskiDev",
  "defaultTitle": "PaskiDev — Lead Full Stack Developer",
  "defaultDescription": "Personal site of Pasqual Peñalver Collado (PaskiDev): Lead Full Stack Developer in Barcelona. Procedurally generated 3D solar system, in-page console, projects, devlog. Rust, Go, React, Three.js.",
  "aboutTitleSuffix": "About — PaskiDev",
  "devlogTitleSuffix": "Devlog — PaskiDev",
  "devlogDescription": "Notes on the systems and tools I build: paskidev.com, Gitorii, Gate, CV Generator.",
  "projectsTitleSuffix": "Projects — PaskiDev",
  "projectsDescription": "Open-source and personal projects: Gitorii, Gate, CV Generator, paskidev.com.",
  "devlogPostSuffix": "PaskiDev Devlog",
  "projectPostSuffix": "PaskiDev Projects"
}

export const DEVLOG_EN = {
  "gitorii-mit-apache": {
    "title": "Gitorii is now MIT OR Apache-2.0",
    "description": "The torii binary and the full CLI/TUI core move to the Rust ecosystem standard dual MIT/Apache license. Commercial features (CI/CD unification via transpiler, hosted snapshots) live in gitorii-cloud and stay proprietary. Open core, no gymnastics."
  },
  "svitrio-gate-go-billing": {
    "title": "Svitrio + gate-go — the first schema in production",
    "description": "The Go emitter of gate-go goes to production in svitrio/billing. Five core types (customer, plan, subscription, invoice, event) generate struct + scan + CRUD from billing.gate. Hand-maintained LOC: 1248 → 469, −62%. First cross-repo validation of the schema-as-source-of-truth bet."
  },
  "gitorii-pipelines": {
    "title": "Gitorii 0.7 — pipelines, jobs, packages and releases from the CLI",
    "description": "The 0.7 line closes the CI gap: torii pipeline / job / package / release, all multi-platform via --remote. Yesterday's release pipeline ran end-to-end without any human touching it."
  },
  "svitrio": {
    "title": "Svitrio — the operator console",
    "description": "First note on Svitrio: a self-hostable admin you point at every SaaS you ship — content, members, billing, plugins. Built at Syrakon. Schema-as-code via Gate. This week the operator scope landed: cross-tenant users, sessions, magic-links log, branding per tenant."
  },
  "gitorii-0-5": {
    "title": "Gitorii 0.5 — private ignore overlay, declarative gates, tighter CLI",
    "description": "The biggest release since 0.1: a machine-private .toriignore.local overlay, declarative [secrets]/[size]/[hooks] gates, an update notifier, and a tightened command surface."
  },
  "cv-generator": {
    "title": "CV Generator — live-preview, neumorphic, multi-CV",
    "description": "A React + FastAPI CV editor with drag-and-drop, neumorphic palettes, dynamic narrow/wide/full layout, multi-CV templates and Chromium-headless PDF export."
  },
  "building-paskidev": {
    "title": "Building paskidev.com",
    "description": "A landing page that pretends to be a universe. No routing, no scroll, no pages — just a single canvas you can talk to."
  },
  "gitorii": {
    "title": "Gitorii — a human-first Git client",
    "description": "A Git client written in Rust with simplified verbs, a built-in secret scanner, snapshots, and multi-platform mirroring."
  },
  "gate": {
    "title": "Gate — a DSL for VCS workflow automation",
    "description": "Replacing Makefiles and CI/CD YAML with a small, readable language built around tasks, dependencies, and parallel execution."
  }
}

export const PROJECTS_EN = {
  "gitorii": {
    "title": "Gitorii",
    "description": "A human-first Git client written in Rust. Simplified commands, pre-commit secret scanner, local snapshots, multi-platform mirroring, a full TUI and first-class CI surface."
  },
  "gate": {
    "title": "Gate",
    "description": "A DSL for version-control workflow automation. Replaces Makefiles and CI/CD YAML with readable syntax. Supports parallel execution and multi-channel notifications."
  },
  "svitrio": {
    "title": "Svitrio",
    "description": "A self-hostable operator console for multi-tenant SaaS, built at Syrakon. Schema-as-code via Gate. Content, members, billing and plugins for every product you operate, in one admin."
  },
  "paskidev": {
    "title": "paskidev.com",
    "description": "A 3D solar system you can talk to. Procedural systems, a glass console, and frosted side drawers — all in one page that never reloads."
  },
  "cv-generator": {
    "title": "CV Generator",
    "description": "Live-preview CV editor with multi-CV management, neumorphic palettes, dynamic layout, drag-and-drop and Chromium-headless PDF export."
  },
  "gate-go": {
    "title": "gate-go",
    "description": "Go toolkit for the Gate schema dialect. Parses .gate files and emits Go structs + scan helpers + scoped CRUD driven by annotations (@go_name, @scoped, @go_type, @only). In production in svitrio/billing since May 2026 (−62% hand-maintained LOC across five tables). v0.8.0."
  },
  "tributo": {
    "title": "Tributo",
    "description": "Spanish tax TUI calculator: net take-home, IRPF, Social Security (employed and self-employed), Corporate Tax and one-off events. Built with ratatui + Gruvbox, keyboard and mouse navigation. Not tax advice. v0.1.0 on crates.io."
  },
  "trazo": {
    "title": "Trazo",
    "description": "Enhanced chart widgets for ratatui: stacked and grouped bars, candlesticks, heatmaps, area plots and richer axes with auto-tick + date formatting. Drop-in for any ratatui app. v0.0.x published on crates.io to claim the name; no usable widgets yet."
  }
}

export const DEVLOG_DATES_EN = {
  "gitorii-pipelines": "2026-05-20",
  "svitrio": "2026-05-16",
  "gitorii-0-5": "2026-04-28",
  "cv-generator": "2026-04-29",
  "building-paskidev": "2026-04-27",
  "gitorii": "2026-04-23",
  "gate": "2026-04-15"
}
