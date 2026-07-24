/**
 * GENERATED FILE — do not edit by hand.
 * Canonical English copy pulled from the svitrio CMS (https://paskidev-api.svitrio.com, project "web").
 * Regenerate with: bun scripts/fetch-cms.mjs
 */
export const en = {
  "console": {
    "openButton": "open console (º / `)",
    "title": "console",
    "toggleHint": "º / ` toggle  ·  esc close",
    "placeholder": "type command…",
    "welcome": "paskidev console — type \"help\" for commands",
    "help": [
      "commands:",
      "  help               show this list",
      "  clear              clear log",
      "  regenerate | new   new random system",
      "  system <type>      single | binary | tertiary | random",
      "  comet              spawn comet now",
      "  lang <code>        en | es | ja | ca | zh | ar | uk",
      "  status             current system info"
    ],
    "apiUnavailable": "api unavailable",
    "regenerated": "system regenerated",
    "systemSet": "system type → {{type}}",
    "systemUnknown": "unknown type: {{type}} (use single|binary|tertiary|random)",
    "cometIncoming": "comet incoming",
    "statusSystem": "system: {{type}}",
    "statusPlanets": "planets: {{count}}",
    "unknownCommand": "unknown command: {{name}}. type \"help\".",
    "langSet": "language → {{lang}}",
    "langUnknown": "unknown language: {{code}} (use en|es|ja|ca|zh|ar|uk)"
  },
  "stack": {
    "builtWith": "built with"
  },
  "visitors": {
    "label": "visitors",
    "total": "total",
    "today": "today"
  },
  "cookies": {
    "message": "this site uses a strictly necessary cookie for your language preference. with your consent, we also load Google Analytics to understand traffic.",
    "accept": "accept analytics",
    "reject": "reject",
    "manage": "manage cookies",
    "statusAccepted": "analytics enabled",
    "statusRejected": "analytics disabled",
    "revoke": "revoke consent"
  },
  "nav": {
    "about": "about me",
    "devlog": "devlog",
    "projects": "projects",
    "backToDevlog": "← back to devlog",
    "backToProjects": "← back to projects",
    "viewProject": "view project",
    "close": "close"
  },
  "about": {
    "body": [
      {
        "kind": "h",
        "text": "Pasqual Peñalver Collado"
      },
      {
        "kind": "p",
        "text": "Lead Full Stack Developer based in Barcelona. ~5 years building high-performance web apps, distributed backends, blockchain systems and AI-powered dev workflows."
      },
      {
        "kind": "p",
        "text": "I like working close to the metal — Rust, Go, Elixir — and shipping interfaces that feel alive. Lately I split my time between leading product engineering and writing developer tools that shape the way I work."
      },
      {
        "kind": "h",
        "text": "experience"
      },
      {
        "kind": "list",
        "items": [
          "Toucan.ink — Lead Full Stack Developer (2022–2026)",
          "Biorem — Full Stack Developer & Sysadmin (2024–2025)",
          "Ingelan — IAM Engineer (2023)",
          "Eurona Istar — Full Stack Developer (2022)",
          "Pukkas — Web Developer (2021–2022)"
        ]
      },
      {
        "kind": "h",
        "text": "frontend"
      },
      {
        "kind": "list",
        "items": [
          "React, Next.js, Astro",
          "TypeScript / JavaScript",
          "TailwindCSS, Three.js, R3F"
        ]
      },
      {
        "kind": "h",
        "text": "backend"
      },
      {
        "kind": "list",
        "items": [
          "Go, Rust, Elixir / Phoenix",
          "Python / FastAPI, Node.js",
          "C / C++ / C# / .NET"
        ]
      },
      {
        "kind": "h",
        "text": "data & infra"
      },
      {
        "kind": "list",
        "items": [
          "PostgreSQL, MongoDB, SQL/PLSQL",
          "Docker, AWS, GCP, CI/CD",
          "PayloadCMS, Directus, Figma",
          "REST · SOAP · WebSocket"
        ]
      },
      {
        "kind": "h",
        "text": "ai"
      },
      {
        "kind": "list",
        "items": [
          "Claude API, Claude Code, Ollama",
          "Prompt engineering, agent workflows"
        ]
      },
      {
        "kind": "h",
        "text": "languages"
      },
      {
        "kind": "list",
        "items": [
          "Catalan (C2)",
          "Spanish (C2)",
          "English (B1)"
        ]
      },
      {
        "kind": "h",
        "text": "links"
      },
      {
        "kind": "list",
        "items": [
          {
            "label": "github.com/PaskiDev",
            "href": "https://github.com/PaskiDev"
          },
          {
            "label": "gitlab.com/PaskiDev",
            "href": "https://gitlab.com/PaskiDev"
          },
          {
            "label": "linkedin.com/in/pasqual-penalver",
            "href": "https://www.linkedin.com/in/pasqual-penalver/"
          },
          {
            "label": "paski@paski.dev",
            "href": "mailto:paski@paski.dev"
          }
        ]
      }
    ]
  },
  "projects": {
    "empty": "no projects yet.",
    "items": [
      {
        "id": "gitorii",
        "title": "Gitorii",
        "description": "A human-first Git client written in Rust. Simplified commands, pre-commit secret scanner, local snapshots, multi-platform mirroring, a full TUI and first-class CI surface (pipeline / job / package / release). Currently v0.9.1, MIT OR Apache-2.0.",
        "tags": [
          "rust",
          "cli",
          "tui",
          "git",
          "ci"
        ]
      },
      {
        "id": "gate",
        "title": "Gate",
        "description": "A DSL for version-control workflow automation. Replaces Makefiles and CI/CD YAML with readable syntax. Supports parallel execution and multi-channel notifications. v0.1.0.",
        "tags": [
          "rust",
          "dsl",
          "ci/cd"
        ]
      },
      {
        "id": "svitrio",
        "title": "Svitrio",
        "description": "A self-hostable operator console for multi-tenant SaaS, built at Syrakon. One admin to run the content, members, billing and plugins of every product you operate. Schema-as-code via Gate. BSL 1.1 today, Apache 2.0 in eight years. Pre-release, v1 targeted for July 2026.",
        "tags": [
          "go",
          "sveltekit",
          "multi-tenant",
          "schema-as-code"
        ]
      },
      {
        "id": "paskidev",
        "title": "paskidev.com",
        "description": "This site. A 3D solar system you can talk to. Procedural systems, a glass console, and frosted side drawers — all in one page that never reloads.",
        "tags": [
          "react",
          "three.js",
          "r3f",
          "vite"
        ]
      },
      {
        "id": "cv-generator",
        "title": "CV Generator",
        "description": "Live-preview CV editor with multi-CV management, neumorphic palettes, dynamic narrow/wide/full section layout, drag-and-drop reordering and Chromium-headless PDF export. React + Vite frontend, FastAPI + SQLite backend.",
        "tags": [
          "react",
          "fastapi",
          "sqlite",
          "pdf"
        ]
      },
      {
        "id": "gate-go",
        "title": "gate-go",
        "description": "Go toolkit for the Gate schema dialect. Parses .gate files and emits Go structs + scan helpers + scoped CRUD driven by annotations (@go_name, @scoped, @go_type, @only). In production in svitrio/billing since May 2026 (−62% hand-maintained LOC across five tables). v0.8.0.",
        "tags": [
          "go",
          "dsl",
          "codegen",
          "schema"
        ]
      },
      {
        "id": "tributo",
        "title": "Tributo",
        "description": "Spanish tax TUI calculator: net take-home, IRPF, Social Security (employed and self-employed), Corporate Tax and one-off events. Built with ratatui + Gruvbox, keyboard and mouse navigation. Not tax advice. v0.1.0 on crates.io.",
        "tags": [
          "rust",
          "tui",
          "taxes",
          "spain",
          "fiscal"
        ]
      },
      {
        "id": "trazo",
        "title": "Trazo",
        "description": "Enhanced chart widgets for ratatui: stacked and grouped bars, candlesticks, heatmaps, area plots and richer axes with auto-tick + date formatting. Drop-in for any ratatui app. v0.0.x published on crates.io to claim the name; no usable widgets yet.",
        "tags": [
          "rust",
          "ratatui",
          "tui",
          "charts",
          "visualization"
        ]
      }
    ]
  },
  "devlog": {
    "empty": "nothing logged yet.",
    "entries": [
      {
        "id": "gitorii-mit-apache",
        "title": "Gitorii is now MIT OR Apache-2.0",
        "excerpt": "The torii binary and the full CLI/TUI core move to the Rust ecosystem standard dual MIT/Apache license. Commercial features (CI/CD unification via transpiler, hosted snapshots) live in gitorii-cloud and stay proprietary. Open core, no gymnastics.",
        "body": [
          {
            "kind": "p",
            "text": "Today I relicensed gitorii. The torii binary and the full CLI/TUI core drop TSAL-1.0 and move to MIT OR Apache-2.0, the standard dual license of the Rust ecosystem. The commercial pieces — unified CI/CD via a transpiler for enterprises, hosted snapshots, other enterprise verticals — live in gitorii-cloud and remain proprietary. It is open core, without the \"personal use only\" or \"90-day evaluation\" clauses the previous license carried."
          },
          {
            "kind": "h",
            "text": "why now"
          },
          {
            "kind": "p",
            "text": "TSAL protected the commercial lever on the binary, but the cost of that protection was a yellow flag on crates.io, exclusion from listings like awesome-rust or awesome-tui, and an automatic block on any contribution from devs whose corporate CLAs reject non-OSS licenses. With 817 downloads on crates.io over the last six weeks, that cost was starting to bite. The binary is the funnel, not the cheque."
          },
          {
            "kind": "h",
            "text": "what changes for users"
          },
          {
            "kind": "p",
            "text": "Probably nothing visible. If you were already using torii under TSAL, you lived in \"Personal Use\", which was always what the license allowed. The difference now is that you can run it in production inside your organisation without any negotiation, contribute from your corporate account, and show up in listings that filtered for OSS."
          },
          {
            "kind": "h",
            "text": "what does NOT change"
          },
          {
            "kind": "p",
            "text": "Gitorii-cloud remains the revenue model of the line. Unified CI/CD, centralised snapshots, runner fleet management, enterprise integrations — all of that lives in a proprietary layer that orchestrates on top of Svitrio. The binary is deliberately open so that adoption has no friction; when an organisation moves from \"I use it\" to \"we use it as centralised infra\", cloud appears as the natural next step."
          },
          {
            "kind": "h",
            "text": "trademarks"
          },
          {
            "kind": "p",
            "text": "The Torii and Gitorii names remain mine as trademarks. There is an explicit note in the README: the code can be redistributed, forks can exist, but they cannot call themselves Torii. To avoid the classic \"rebranded commercial fork\" that cannibalises the name before the brand has any weight."
          },
          {
            "kind": "h",
            "text": "how to contribute"
          },
          {
            "kind": "p",
            "text": "Pull requests under the Developer Certificate of Origin 1.1. Sign with git commit -s or add the sign-off manually at the end of the commit message. No CLA, no extra friction. This keeps the legal posture while not turning every PR into a negotiation."
          },
          {
            "kind": "h",
            "text": "technical note of the day (v0.9.1)"
          },
          {
            "kind": "p",
            "text": "On the same day I was able to drop rust-toolchain.toml, which pinned the build to rustc 1.94.0. It had been there since March to avoid rustc 1.95's ICE in the crypto chain russh pulled in. Upstream has settled: russh 0.61.1, ed25519 / signature / pkcs8 / spki / password-hash / ml-kem out of RC, ssh-key out of the internal fork. The build is clean on stable rustc, no extra nasm, no ancient toolchain. New users now just run cargo install gitorii --locked and that's it."
          },
          {
            "kind": "h",
            "text": "what is next"
          },
          {
            "kind": "p",
            "text": "Next months: structured docs (the README ones are good but docs/ debt has piled up), more tests, deciding the stability contract for the CLI. v1.0 is on a realistic horizon between September and October 2026 — the codebase is already more mature than the 0.x version number suggests; what remains is hardening and documentation work, not large features."
          }
        ]
      },
      {
        "id": "svitrio-gate-go-billing",
        "title": "Svitrio + gate-go — the first schema in production",
        "excerpt": "The Go emitter of gate-go goes to production in svitrio/billing. Five core types (customer, plan, subscription, invoice, event) generate struct + scan + CRUD from billing.gate. Hand-maintained LOC: 1248 → 469, −62%. First cross-repo validation of the schema-as-source-of-truth bet.",
        "body": [
          {
            "kind": "p",
            "text": "Yesterday closed a milestone months in the making: Svitrio's billing module stopped hand-maintaining the structs and the core store of its five central tables. All of that is now generated from billing.gate at go generate time, via the gate-go Go emitter."
          },
          {
            "kind": "h",
            "text": "what gets generated"
          },
          {
            "kind": "p",
            "text": "The five core types — customer, plan, subscription, invoice, event — now have their structs, scan helpers and scoped CRUD (everything filtered by project_id automatically) emitted into billing_generated.go. The real definitions live in pkg/module/billing/billing.gate, with @go_name for struct names, @scoped(project_id) for per-tenant isolation, and @go_type for typed enums (SubscriptionStatus, InvoiceStatus, and so on)."
          },
          {
            "kind": "h",
            "text": "the line count effect"
          },
          {
            "kind": "p",
            "text": "Hand-maintained LOC across those five tables: 1248 → 469, a −62% drop. The 947 generated lines become owned by the schema, regenerated on every change. It is not \"less code\" in a vacuum — it is code that changes by editing a single declarative file rather than by round-tripping through five tightly coupled Go files."
          },
          {
            "kind": "h",
            "text": "why it matters"
          },
          {
            "kind": "p",
            "text": "I had been defending the schema-as-source-of-truth bet for months without hard production proof. This commit is the first one. It crosses two repos: gate-go (the emitter) and svitrio (the real consumer). Any divergence between the declared schema and the handlers writing rows is now caught by go build; any field you add to the .gate file appears in the struct without touching anything else."
          },
          {
            "kind": "h",
            "text": "the gate-go releases this forced"
          },
          {
            "kind": "p",
            "text": "The emitter was not ready for this in May. Five versions shipped in direct response to what billing needed: v0.3 with @go_name, StoreType, idiomatic NotFoundError; v0.4 with JSONType plus --only / --output flags (mixing generated + hand-written in the same package); v0.5 with @go_type for enums and typed slices; v0.6 with CreateValidation and CreateDefaults (required fields and defaults like EUR / month / active); v0.6.2 with a fix to the UpdateX datetime patch codegen. The UpdateEvent datetime bug (fixed in v0.7) I regenerated after the fact."
          },
          {
            "kind": "h",
            "text": "the hard one: ai_provider"
          },
          {
            "kind": "p",
            "text": "Today I tried the same pattern on the ai_provider table in the AI module. This one has an invariant the generator cannot express: \"exactly one default provider per project\". Create or update needs a COUNT + cross-row clearDefault before writing. The v0.8 emitter with --store-ops let me generate only read and delete (--store-ops=get,list,delete), leaving Create / Update hand-written against the generated struct. LOC: 308 → 245, −21%. That less spectacular gradient is the expected one: invariant-heavy logic carries weight, and the saving shows it."
          },
          {
            "kind": "h",
            "text": "what is next"
          },
          {
            "kind": "p",
            "text": "Four modules left to migrate: system_auth, opsettings, usage and webhooks. Content has the most complex logic because of the JSONMap migration across schema versions. Translations is trivial. The strategy is to chew through one module at a time and let real usage pressure inform the next gate-go release. The emitter exists today because billing needed it, not because someone drew a roadmap."
          }
        ]
      },
      {
        "id": "gitorii-pipelines",
        "title": "Gitorii 0.7 — pipelines, jobs, packages and releases from the CLI",
        "date": "2026-05-20",
        "excerpt": "The 0.7 line closes the CI gap: torii pipeline / job / package / release, all multi-platform via --remote. Yesterday's release pipeline ran end-to-end without any human touching it.",
        "body": [
          {
            "kind": "p",
            "text": "The 0.7 line has been about one thing: making Gitorii self-sufficient for everything you do with a remote, not just the git plumbing. Until 0.6 you still had to open a browser tab to retry a failed pipeline, browse job logs, or clean up the package registry after a botched release. 0.7.11 closes that gap."
          },
          {
            "kind": "h",
            "text": "torii pipeline"
          },
          {
            "kind": "p",
            "text": "The 0.7.7 release introduced torii pipeline — list, cancel, retry, delete — backed by both the GitLab and GitHub APIs. It is the verb I use every day: a release tag triggers a pipeline, the pipeline shows up in torii pipeline list with its status, and if something needs nudging I can retry or cancel it without leaving the terminal."
          },
          {
            "kind": "h",
            "text": "torii job"
          },
          {
            "kind": "p",
            "text": "0.7.10 went one level deeper with torii job — list, log, retry, cancel, artifacts, erase. log streams a single job's output straight to the terminal, artifacts downloads what a job produced, retry kicks an individual job (not the whole pipeline). The \"go deeper\" pattern is the same everywhere: pipeline gives you the overview, job gives you the cell."
          },
          {
            "kind": "h",
            "text": "torii package and torii release"
          },
          {
            "kind": "p",
            "text": "Same release also landed torii package (list, files, delete — GitLab-only for now) and torii release (list, show, edit, delete) on both backends. Release-notes editing from the CLI is a small thing that ends up mattering: you cut a release, realise the body needs a tweak, and you can fix it in one command instead of clicking through a web UI."
          },
          {
            "kind": "h",
            "text": "--remote NAME"
          },
          {
            "kind": "p",
            "text": "0.7.11 added the --remote NAME flag to every CI command, so repos that push to both GitLab and GitHub get a deterministic target. Without it the CLI uses your default push remote; with it you can say \"list the pipelines on the github mirror, then cancel that one on gitlab\". The TUI hub for the same idea is what 0.7.12 is about."
          },
          {
            "kind": "h",
            "text": "yesterday"
          },
          {
            "kind": "p",
            "text": "Yesterday was a long day. The release pipeline for 0.7.10 had been failing on the self-hosted runner for hours — Arch + rustc 1.94 + glibc combo behaving differently than the gitlab.com runner, and I spent close to thirteen hours chasing it before realising the right fix was to stop self-hosting that piece and let gitlab.com run it. Once that was sorted the pipelines for 0.7.10, 0.7.11 and the in-flight 0.7.12 all ran cleanly through the night — release, tag, crates.io publish, github mirror, package upload, all without me touching anything. First time end-to-end."
          },
          {
            "kind": "h",
            "text": "install caveat"
          },
          {
            "kind": "p",
            "text": "A note for installers: the SSH transport still pulls a few -rc crypto crates (the russh + rsa/sec1/elliptic-curve chain), so cargo install --locked gitorii is the recommended form. Without --locked a fresh resolver run can pick up newer rc patches that have not been validated. The 0.8.0 line is going to rework the SSH transport precisely to get rid of that whole tree."
          },
          {
            "kind": "h",
            "text": "where it is going"
          },
          {
            "kind": "p",
            "text": "0.7.12 is finishing the TUI side of the CI surface: a Platform hub with one tab per remote, plus --remote all on the CLI for fan-out commands. 0.7.13 will add the generic plugin discovery mechanism (torii-<verb> binaries in PATH, same pattern as git-lfs) so the surface can grow without bloating the core binary. 0.8.0 is the strategic milestone: platforms-as-first-class-citizens and the SSH transport rework."
          }
        ]
      },
      {
        "id": "svitrio",
        "title": "Svitrio — the operator console",
        "date": "2026-05-16",
        "excerpt": "First note on Svitrio: a self-hostable admin you point at every SaaS you ship — content, members, billing, plugins. Built at Syrakon. Schema-as-code via Gate. This week the operator scope landed: cross-tenant users, sessions, magic-links log, branding per tenant.",
        "body": [
          {
            "kind": "p",
            "text": "This is the first time I write publicly about Svitrio, so a one-paragraph sketch first, and then what actually shipped this week."
          },
          {
            "kind": "h",
            "text": "what svitrio is"
          },
          {
            "kind": "p",
            "text": "Svitrio is a self-hostable operator console for multi-tenant SaaS. The shorter way to say it: every small product I ship eventually grows the same set of side-tools — a content surface, a way to invite people in, a way to charge them, a way to switch optional modules on and off per tenant. Svitrio is that side-toolkit, written once. It is what I build at Syrakon (the studio); paskidev is where I write about it."
          },
          {
            "kind": "p",
            "text": "Underneath, two things make it specific rather than yet-another-CMS. First, the schema lives as code: content types are declared in a .gate file in your repo, parsed by gate-go at boot. Diffs and migrations are normal git artefacts, not a schema-builder UI that drifts between environments. Second, the modules are real Go packages — Content and Auth are core, Billing is the first opt-in, Analytics is next. A disabled module returns 404; it is indistinguishable from one that does not exist."
          },
          {
            "kind": "p",
            "text": "Licence is BSL 1.1 today, automatically Apache 2.0 in eight years. v1 is targeted for July 2026."
          },
          {
            "kind": "h",
            "text": "the operator scope"
          },
          {
            "kind": "p",
            "text": "This week the second scope of the admin landed. Until now Svitrio had a per-project scope (one tenant's editorial work) and an embryonic operator section. As of this week, /operator/ is a real surface: a cross-tenant dashboard for the person running the platform, not the person editing it."
          },
          {
            "kind": "h",
            "text": "what shipped"
          },
          {
            "kind": "p",
            "text": "Users & sessions: every account that has ever signed into any tenant, with a per-user detail card, parsed user-agents, presence dot, and a revoke-other-sessions action. KPI filters and email search on top. Magic-links log with the same KPI treatment. Editable global settings in a dense row layout, so I am not stacking cards for things that are really just key-value pairs. Activity feed across tenants, a modules catalog (which tenants have which plugins on), system health, and a webhook delivery log."
          },
          {
            "kind": "p",
            "text": "Branding moved into the operator scope too, paired with the Plugin Manager: per-tenant logo, name, accent colour, favicon, a themed login page, and a small \"Powered by Svitrio\" badge that the tenant can switch off on the paid plan. The point of putting branding next to the Plugin Manager is that both are operator decisions, not editor decisions — the person running the platform decides what each tenant gets to look like and what modules they can switch on."
          },
          {
            "kind": "h",
            "text": "fixes that mattered"
          },
          {
            "kind": "p",
            "text": "Two small things worth noting: SQLITE_BUSY under concurrent writers was tamed (the default DB is SQLite; under operator-scope load you start to feel it), and the sidebar layout finally stopped fighting the project switcher (it lives as a flex sibling now, not a sticky-inside-a-scroll-container)."
          },
          {
            "kind": "h",
            "text": "where it is going"
          },
          {
            "kind": "p",
            "text": "Next up: the Insights module went out as the second first-party plugin alongside Billing — per-tenant analytics that surfaces in the same Plugin Manager flow. After that, the API-request tracking that started this week becomes its own chart metric, and the operator stats grow a per-platform breakdown table. v1 in July is still about closing the operator surface, not adding more modules — modules can land any time once the spine is solid."
          }
        ]
      },
      {
        "id": "gitorii-0-5",
        "title": "Gitorii 0.5 — private ignore overlay, declarative gates, tighter CLI",
        "date": "2026-04-28",
        "excerpt": "The biggest release since 0.1: a machine-private .toriignore.local overlay, declarative [secrets]/[size]/[hooks] gates, an update notifier, and a tightened command surface.",
        "body": [
          {
            "kind": "p",
            "text": "0.5 is the biggest release since the first one. The bulk of it is about treating ignore rules and pre-save gates as configuration with real shape — not a flat list of globs — and giving each developer a private overlay so they can keep machine-local rules out of the public repo."
          },
          {
            "kind": "h",
            "text": "private overlay: .toriignore.local"
          },
          {
            "kind": "p",
            "text": "A new file, .toriignore.local, lives next to .toriignore but never gets committed. Gitorii auto-gitignores it and merges it on top of the public file at runtime. Tighter local size limits override the public ones, so you can keep a stricter personal policy without forcing it on the rest of the team."
          },
          {
            "kind": "p",
            "text": "The use case is concrete: I want my own machine to refuse to save anything matching a custom regex, or to block files above 100 KB in a particular folder, without polluting the shared .toriignore that everybody pulls."
          },
          {
            "kind": "h",
            "text": "torii ignore add | secret | list"
          },
          {
            "kind": "p",
            "text": "Editing ignore files by hand is fine until you do it ten times a day. The new \"torii ignore\" command group manages rules from the CLI: add for plain globs, secret for sensitive patterns, list to show the merged rule set. The secret subcommand defaults to the .local file, so you have to opt into making a recon-bait pattern public via --public — which prints a warning before writing."
          },
          {
            "kind": "h",
            "text": "declarative gates"
          },
          {
            "kind": "p",
            "text": "The .toriignore file now grows three structured sections: [secrets] for custom regex secret rules, [size] for per-path size limits, and [hooks] for shell commands that run as pre-save or pre-sync gates. The whole pre-save pipeline is declarative now — no shell hook plumbing, no separate config file. The same scanner that catches API keys and JWTs can be extended per repo without forking gitorii."
          },
          {
            "kind": "h",
            "text": "update notifier"
          },
          {
            "kind": "p",
            "text": "Both the CLI and the TUI check crates.io for newer versions and surface a banner. The TUI puts it in the header, the CLI prints it on next run. Quiet enough to ignore, loud enough that you actually notice the upgrade."
          },
          {
            "kind": "h",
            "text": "tighter command surface"
          },
          {
            "kind": "p",
            "text": "I promoted blame, scan and cherry-pick to top-level commands — they get used too often to live two levels deep. ls, unstage and repo got demoted to subcommands of more general groups. Mirror primary and replica got consolidated under a single mirror surface so I do not have to remember which subcommand the verb lives on."
          },
          {
            "kind": "h",
            "text": "fixes"
          },
          {
            "kind": "p",
            "text": "A pile of edge cases finally landed: pull branch handling, remote link, unstage, rebase --root, amend after a history rewrite, branch --orphan, and more save flag combinations. Most of these were small bugs I had been tolerating; 0.5 is also a cleanup release."
          },
          {
            "kind": "h",
            "text": "where it is going"
          },
          {
            "kind": "p",
            "text": "0.6 is going to push on the editor side: an LSP-style integration so the secret scanner and gate engine can show up directly in your editor, before the save event. The declarative .toriignore format is the foundation for that."
          }
        ]
      },
      {
        "id": "cv-generator",
        "title": "CV Generator — live-preview, neumorphic, multi-CV",
        "date": "2026-04-29",
        "excerpt": "A React + FastAPI CV editor with drag-and-drop, neumorphic palettes, dynamic narrow/wide/full layout, multi-CV templates and Chromium-headless PDF export.",
        "body": [
          {
            "kind": "p",
            "text": "I needed a CV I could iterate on the way I iterate on code: live preview, version control, layout as data. Existing builders either lock you into a template, hide the structure behind drag-zones, or don't let you keep multiple CVs side by side. So I wrote my own."
          },
          {
            "kind": "h",
            "text": "stack"
          },
          {
            "kind": "p",
            "text": "React + Vite for the editor (dnd-kit for drag-and-drop). FastAPI + SQLAlchemy + SQLite for the backend. Pyppeteer driving headless Chromium for the PDF export. The frontend talks to the backend through a thin /api proxy in vite.config."
          },
          {
            "kind": "h",
            "text": "multi-cv"
          },
          {
            "kind": "p",
            "text": "Every CV is a row in SQLite with all of its sections (personal, contact, languages, soft/tech skills, experiences with bullets, education, certifications, projects) as separate tables linked by foreign key, plus three JSON columns: layout, palette, typography. The selector at the top lets me create, duplicate, save and delete; auto-save kicks in two seconds after the last change."
          },
          {
            "kind": "h",
            "text": "dynamic layout"
          },
          {
            "kind": "p",
            "text": "Each section declares a width — narrow (230px), wide (1fr) or full — and the renderer pairs adjacent sections automatically: narrow + wide becomes a 2-column grid; two wides each get their own row; full takes the whole width. Per-section flags (\"alone\", \"align\", \"shadow\") give me escape hatches without breaking the auto-pairing."
          },
          {
            "kind": "h",
            "text": "neumorphic palette"
          },
          {
            "kind": "p",
            "text": "The palette editor exposes six colors (background, three text levels, accent, dates) and derives the inset/outset shadows from the background lightness. The result is a soft, slightly tactile look that still prints cleanly to PDF."
          },
          {
            "kind": "h",
            "text": "pdf export"
          },
          {
            "kind": "p",
            "text": "The frontend has a /print route that reads the current CV from window.__CV_PRINT__. The backend opens that route in a headless Chromium, waits for paint and dumps an A4 PDF straight back as a binary response. Same DOM the user sees, no separate template engine."
          },
          {
            "kind": "h",
            "text": "undo/redo + json io"
          },
          {
            "kind": "p",
            "text": "Ctrl+Z / Ctrl+Shift+Z move through a 50-step in-memory history that resets when you switch CV. JSON import/export is a clean dump (no DB ids), so you can hand-edit a CV in any text editor and load it back."
          },
          {
            "kind": "h",
            "text": "where it is going"
          },
          {
            "kind": "p",
            "text": "Next: real templates marketplace, locale-aware date formatting, AI-assisted bullets via Claude API, and an export-to-LaTeX path for the people who insist on it."
          }
        ]
      },
      {
        "id": "building-paskidev",
        "title": "Building paskidev.com",
        "date": "2026-04-27",
        "excerpt": "A landing page that pretends to be a universe. No routing, no scroll, no pages — just a single canvas you can talk to.",
        "body": [
          {
            "kind": "p",
            "text": "I never wanted a normal portfolio. The idea of \"click here to read about me, click there to see my projects\" feels like a tiny museum nobody asked for. So I made the opposite — one page, one universe, no navigation."
          },
          {
            "kind": "p",
            "text": "You land on a procedurally generated solar system. Single star, binary, tertiary — sometimes a neutron star throwing particle jets, sometimes a nebula drifting in the background. Every reload is a different sky. That is the whole point. The site is the project."
          },
          {
            "kind": "h",
            "text": "the console"
          },
          {
            "kind": "p",
            "text": "Below the universe there is a glass-blur console. You can press a key, type \"system tertiary\", \"comet\", \"regenerate\" — and the world rearranges itself. It feels like talking to a tiny cosmos. Building it was the moment the site stopped being \"a website\" and became something I actually wanted to use."
          },
          {
            "kind": "h",
            "text": "the drawers"
          },
          {
            "kind": "p",
            "text": "About, projects, devlog — they slide in from the right as frosted-glass drawers, never leaving the page. No router, no transitions between routes, no loading states. The universe keeps spinning behind everything you read."
          },
          {
            "kind": "h",
            "text": "why bother"
          },
          {
            "kind": "p",
            "text": "Because most personal sites are templates with a name swapped in. This one is a place. If you came here, I want you to remember the sky and the typing thing — not a hero section with a parallax photo."
          }
        ]
      },
      {
        "id": "gitorii",
        "title": "Gitorii — a human-first Git client",
        "date": "2026-04-23",
        "excerpt": "A Git client written in Rust with simplified verbs, a built-in secret scanner, snapshots, and multi-platform mirroring.",
        "body": [
          {
            "kind": "p",
            "text": "Git is brilliant and brutal. The data model is elegant, but the porcelain is a fossil museum: thirty years of accumulated commands, half of them named after the wrong layer of the system. Gitorii is my attempt to put a sane front-end in front of all of that, written in Rust, focused on the verbs you actually use."
          },
          {
            "kind": "h",
            "text": "simplified commands"
          },
          {
            "kind": "p",
            "text": "Most workflows reduce to a handful of intents — save, sync, scan, snapshot. Gitorii exposes them as first-class commands (\"torii save -am\", \"torii sync --push\") and pushes the rest into subcommands you only see when you need them. The CLI is built around what people do, not what the underlying plumbing happens to be called."
          },
          {
            "kind": "h",
            "text": "pre-commit secret scanner"
          },
          {
            "kind": "p",
            "text": "A staged-files scanner runs before every save. It catches the obvious leaks — API keys, JWTs, private key blocks — using a fast pattern set with very few false positives. It also runs on demand via \"torii scan\", which I use as a CI smoke test."
          },
          {
            "kind": "h",
            "text": "snapshots"
          },
          {
            "kind": "p",
            "text": "Local snapshots are work-in-progress saves that never touch the index or remote. Useful when you want to bookmark a state mid-rebase or before a destructive operation. Restoring is a single command and there is no commit pollution."
          },
          {
            "kind": "h",
            "text": "multi-platform mirroring"
          },
          {
            "kind": "p",
            "text": "A single \"torii mirror\" pushes to GitHub, GitLab, Codeberg and any private remote at once. I run open source on multiple platforms by default, and this kept me from writing the same shell script in every repo."
          },
          {
            "kind": "h",
            "text": "tui"
          },
          {
            "kind": "p",
            "text": "There is also a full ratatui-based TUI (\"torii tui\") for interactive triage — staging, log walking, diff inspection, branch ops — when typing every flag stops making sense."
          },
          {
            "kind": "h",
            "text": "where it is going"
          },
          {
            "kind": "p",
            "text": "Currently v0.3.1. Next milestones are richer history rewriting tools, an LSP-style integration for editors, and better hooks around the secret scanner so teams can extend the rule set without forking."
          }
        ]
      },
      {
        "id": "gate",
        "title": "Gate — a DSL for VCS workflow automation",
        "date": "2026-04-15",
        "excerpt": "Replacing Makefiles and CI/CD YAML with a small, readable language built around tasks, dependencies, and parallel execution.",
        "body": [
          {
            "kind": "p",
            "text": "Every project I touch eventually grows a Makefile, a justfile, a couple of shell scripts and a CI YAML that all do roughly the same thing in different dialects. Gate is a small DSL whose only job is to describe these workflows once, locally and in CI, with the same syntax."
          },
          {
            "kind": "h",
            "text": "task graph, not a script"
          },
          {
            "kind": "p",
            "text": "A Gate file declares tasks with explicit inputs, outputs and dependencies. The runtime builds a DAG and executes it — so independent tasks run in parallel automatically, and a single failure does not pull down work that would have succeeded. No Make-style fragile timestamp magic; the dependency graph is data."
          },
          {
            "kind": "h",
            "text": "parallel by default"
          },
          {
            "kind": "p",
            "text": "Tasks with no shared dependencies run concurrently. The scheduler respects a configurable concurrency cap and streams output per task, prefixed and colored, so a parallel build still reads top-to-bottom in your terminal."
          },
          {
            "kind": "h",
            "text": "multi-channel notifications"
          },
          {
            "kind": "p",
            "text": "Hooks for \"on success\" and \"on failure\" can fire to Slack, Discord, email, or a custom webhook. I use it to keep long-running release pipelines surfaced in the right channel without writing yet another notify.sh."
          },
          {
            "kind": "h",
            "text": "why a DSL and not yaml"
          },
          {
            "kind": "p",
            "text": "YAML lies — it looks structured until you need conditionals, loops or expressions. Then you end up with templating in strings. A DSL with real expressions, types and a parser that gives proper errors is, in my experience, less code overall and dramatically easier to debug."
          },
          {
            "kind": "h",
            "text": "status"
          },
          {
            "kind": "p",
            "text": "v0.1.0 on crates.io as \"gate-lang\". Core scheduler is stable; the standard library of tasks and CI integrations is still growing. Pairs naturally with Gitorii but works on any repo."
          }
        ]
      }
    ]
  }
}
