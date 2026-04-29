export const en = {
  console: {
    openButton: 'open console (º / `)',
    title: 'console',
    toggleHint: 'º / ` toggle  ·  esc close',
    placeholder: 'type command…',
    welcome: 'paskidev console — type "help" for commands',
    help: [
      'commands:',
      '  help               show this list',
      '  clear              clear log',
      '  regenerate | new   new random cosmos',
      '  cosmos <type>      system | galaxy | random',
      '  system <type>      single | binary | tertiary | random',
      '  galaxy <type>      spiral | barred | elliptical | lenticular | irregular | random',
      '  comet              spawn comet now (system only)',
      '  lang <code>        en | es | ja | ca | zh | ar | uk',
      '  status             current cosmos info'
    ],
    apiUnavailable: 'api unavailable',
    regenerated: 'cosmos regenerated',
    systemSet: 'system type → {{type}}',
    systemUnknown: 'unknown type: {{type}} (use single|binary|tertiary|random)',
    cosmosSet: 'cosmos → {{type}}',
    cosmosUnknown: 'unknown cosmos: {{type}} (use system|galaxy|random)',
    galaxySet: 'galaxy type → {{type}}',
    galaxyUnknown: 'unknown type: {{type}} (use spiral|barred|elliptical|lenticular|irregular|random)',
    cometIncoming: 'comet incoming',
    statusCosmos: 'cosmos: {{type}}',
    statusSystem: 'system: {{type}}',
    statusGalaxy: 'galaxy: {{type}}',
    statusPlanets: 'planets: {{count}}',
    unknownCommand: 'unknown command: {{name}}. type "help".',
    langSet: 'language → {{lang}}',
    langUnknown: 'unknown language: {{code}} (use en|es|ja|ca|zh|ar|uk)'
  },
  stack: {
    builtWith: 'built with'
  },
  visitors: {
    label: 'visitors',
    total: 'total',
    today: 'today'
  },
  cookies: {
    message: 'this site uses a strictly necessary cookie for your language preference. with your consent, we also load Google Analytics to understand traffic.',
    accept: 'accept analytics',
    reject: 'reject',
    manage: 'manage cookies',
    statusAccepted: 'analytics enabled',
    statusRejected: 'analytics disabled',
    revoke: 'revoke consent'
  },
  nav: {
    about: 'about me',
    devlog: 'devlog',
    projects: 'projects',
    backToDevlog: '← back to devlog',
    backToProjects: '← back to projects',
    viewProject: 'view project',
    close: 'close'
  },
  about: {
    body: [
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
  },
  projects: {
    empty: 'no projects yet.',
    items: [
      {
        id: 'gitorii',
        title: 'Gitorii',
        description: 'A human-first Git client written in Rust. Simplified commands, pre-commit secret scanner, local snapshots, multi-platform mirroring and a full TUI. Currently v0.3.1.',
        tags: ['rust', 'cli', 'tui', 'git']
      },
      {
        id: 'gate',
        title: 'Gate',
        description: 'A DSL for version-control workflow automation. Replaces Makefiles and CI/CD YAML with readable syntax. Supports parallel execution and multi-channel notifications. v0.1.0.',
        tags: ['rust', 'dsl', 'ci/cd']
      },
      {
        id: 'paskidev',
        title: 'paskidev.com',
        description: 'This site. A 3D solar system you can talk to. Procedural systems, a glass console, and frosted side drawers — all in one page that never reloads.',
        tags: ['react', 'three.js', 'r3f', 'vite']
      },
      {
        id: 'cv-generator',
        title: 'CV Generator',
        description: 'Live-preview CV editor with multi-CV management, neumorphic palettes, dynamic narrow/wide/full section layout, drag-and-drop reordering and Chromium-headless PDF export. React + Vite frontend, FastAPI + SQLite backend.',
        tags: ['react', 'fastapi', 'sqlite', 'pdf']
      }
    ]
  },
  devlog: {
    empty: 'nothing logged yet.',
    entries: [
      {
        id: 'gitorii-0-5',
        title: 'Gitorii 0.5 — private ignore overlay, declarative gates, tighter CLI',
        excerpt: 'The biggest release since 0.1: a machine-private .toriignore.local overlay, declarative [secrets]/[size]/[hooks] gates, an update notifier, and a tightened command surface.',
        body: [
          { kind: 'p', text: '0.5 is the biggest release since the first one. The bulk of it is about treating ignore rules and pre-save gates as configuration with real shape — not a flat list of globs — and giving each developer a private overlay so they can keep machine-local rules out of the public repo.' },
          { kind: 'h', text: 'private overlay: .toriignore.local' },
          { kind: 'p', text: 'A new file, .toriignore.local, lives next to .toriignore but never gets committed. Gitorii auto-gitignores it and merges it on top of the public file at runtime. Tighter local size limits override the public ones, so you can keep a stricter personal policy without forcing it on the rest of the team.' },
          { kind: 'p', text: 'The use case is concrete: I want my own machine to refuse to save anything matching a custom regex, or to block files above 100 KB in a particular folder, without polluting the shared .toriignore that everybody pulls.' },
          { kind: 'h', text: 'torii ignore add | secret | list' },
          { kind: 'p', text: 'Editing ignore files by hand is fine until you do it ten times a day. The new "torii ignore" command group manages rules from the CLI: add for plain globs, secret for sensitive patterns, list to show the merged rule set. The secret subcommand defaults to the .local file, so you have to opt into making a recon-bait pattern public via --public — which prints a warning before writing.' },
          { kind: 'h', text: 'declarative gates' },
          { kind: 'p', text: 'The .toriignore file now grows three structured sections: [secrets] for custom regex secret rules, [size] for per-path size limits, and [hooks] for shell commands that run as pre-save or pre-sync gates. The whole pre-save pipeline is declarative now — no shell hook plumbing, no separate config file. The same scanner that catches API keys and JWTs can be extended per repo without forking gitorii.' },
          { kind: 'h', text: 'update notifier' },
          { kind: 'p', text: 'Both the CLI and the TUI check crates.io for newer versions and surface a banner. The TUI puts it in the header, the CLI prints it on next run. Quiet enough to ignore, loud enough that you actually notice the upgrade.' },
          { kind: 'h', text: 'tighter command surface' },
          { kind: 'p', text: 'I promoted blame, scan and cherry-pick to top-level commands — they get used too often to live two levels deep. ls, unstage and repo got demoted to subcommands of more general groups. Mirror primary and replica got consolidated under a single mirror surface so I do not have to remember which subcommand the verb lives on.' },
          { kind: 'h', text: 'fixes' },
          { kind: 'p', text: 'A pile of edge cases finally landed: pull branch handling, remote link, unstage, rebase --root, amend after a history rewrite, branch --orphan, and more save flag combinations. Most of these were small bugs I had been tolerating; 0.5 is also a cleanup release.' },
          { kind: 'h', text: 'where it is going' },
          { kind: 'p', text: '0.6 is going to push on the editor side: an LSP-style integration so the secret scanner and gate engine can show up directly in your editor, before the save event. The declarative .toriignore format is the foundation for that.' }
        ]
      },
      {
        id: 'cv-generator',
        title: 'CV Generator — live-preview, neumorphic, multi-CV',
        excerpt: 'A React + FastAPI CV editor with drag-and-drop, neumorphic palettes, dynamic narrow/wide/full layout, multi-CV templates and Chromium-headless PDF export.',
        body: [
          { kind: 'p', text: 'I needed a CV I could iterate on the way I iterate on code: live preview, version control, layout as data. Existing builders either lock you into a template, hide the structure behind drag-zones, or don\'t let you keep multiple CVs side by side. So I wrote my own.' },
          { kind: 'h', text: 'stack' },
          { kind: 'p', text: 'React + Vite for the editor (dnd-kit for drag-and-drop). FastAPI + SQLAlchemy + SQLite for the backend. Pyppeteer driving headless Chromium for the PDF export. The frontend talks to the backend through a thin /api proxy in vite.config.' },
          { kind: 'h', text: 'multi-cv' },
          { kind: 'p', text: 'Every CV is a row in SQLite with all of its sections (personal, contact, languages, soft/tech skills, experiences with bullets, education, certifications, projects) as separate tables linked by foreign key, plus three JSON columns: layout, palette, typography. The selector at the top lets me create, duplicate, save and delete; auto-save kicks in two seconds after the last change.' },
          { kind: 'h', text: 'dynamic layout' },
          { kind: 'p', text: 'Each section declares a width — narrow (230px), wide (1fr) or full — and the renderer pairs adjacent sections automatically: narrow + wide becomes a 2-column grid; two wides each get their own row; full takes the whole width. Per-section flags ("alone", "align", "shadow") give me escape hatches without breaking the auto-pairing.' },
          { kind: 'h', text: 'neumorphic palette' },
          { kind: 'p', text: 'The palette editor exposes six colors (background, three text levels, accent, dates) and derives the inset/outset shadows from the background lightness. The result is a soft, slightly tactile look that still prints cleanly to PDF.' },
          { kind: 'h', text: 'pdf export' },
          { kind: 'p', text: 'The frontend has a /print route that reads the current CV from window.__CV_PRINT__. The backend opens that route in a headless Chromium, waits for paint and dumps an A4 PDF straight back as a binary response. Same DOM the user sees, no separate template engine.' },
          { kind: 'h', text: 'undo/redo + json io' },
          { kind: 'p', text: 'Ctrl+Z / Ctrl+Shift+Z move through a 50-step in-memory history that resets when you switch CV. JSON import/export is a clean dump (no DB ids), so you can hand-edit a CV in any text editor and load it back.' },
          { kind: 'h', text: 'where it is going' },
          { kind: 'p', text: 'Next: real templates marketplace, locale-aware date formatting, AI-assisted bullets via Claude API, and an export-to-LaTeX path for the people who insist on it.' }
        ]
      },
      {
        id: 'building-paskidev',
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
  }
}
