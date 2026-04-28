# paskidev.com

Personal site of [PaskiDev](https://paski.dev). One page, no routing — a procedurally generated 3D solar system you can talk to via an in-page console, with frosted-glass side drawers for about / projects / devlog.

## Stack

- **Runtime/build**: Bun, Vite 7
- **UI**: React 19, Three.js, @react-three/fiber, @react-three/drei
- **Content**: i18next (en, es, ja, ca, zh, ar, uk) with cookie-persisted language
- **Server**: `Bun.serve` static + `bun:sqlite` visit counter
- **Deploy**: Multi-stage Docker (bun builder + bun runtime, non-root, healthcheck)

## Features

- Procedural solar system: single / binary / tertiary / blackhole-less variants, neutron stars with particle jets, optional nebula
- In-page glass console (toggle with `` ` `` / `º` / `Ctrl+\`) with command history
- Side drawers for About me / Projects / Devlog (devlog has list + article view)
- 7 languages with sliding language switcher and full RTL support for Arabic
- Dynamic-year copyright, cookie notice, persistent visitor counter (total + today)
- Auto-fit orthographic camera based on system extent

## Console commands

```
help               show command list
clear              clear log
regenerate | new   new random system
system <type>      single | binary | tertiary | random
comet              spawn comet now
lang <code>        en | es | ja | ca | zh | ar | uk
status             current system info
```

## Local development

Requires [Bun](https://bun.sh) ≥ 1.3.

```bash
bun install
bun run dev          # vite dev server on http://localhost:5173
```

Other scripts:

```bash
bun run build        # production build → dist/
bun run preview      # serve dist/ via vite
bun run lint         # eslint
bun run server.js    # production server (bun:sqlite + SPA fallback)
```

## Production server

`server.js` runs on Bun and:

- Serves `dist/` with SPA fallback to `index.html`
- `Cache-Control: immutable` for `/assets/*`, `no-store` for `/index.html`
- Path traversal guard via `safeJoin`
- `POST /api/visit` — increments visitor counter, deduped per session cookie (30 min TTL)
- `GET /api/stats` — `{ total, today }`
- SQLite DB at `${DATA_DIR:-./data}/visits.db`

Env vars:

| Name       | Default                | Purpose                       |
| ---------- | ---------------------- | ----------------------------- |
| `HOST`     | `0.0.0.0`              | bind address                  |
| `PORT`     | `3001`                 | listen port                   |
| `DATA_DIR` | `./data`               | SQLite directory              |

## Docker

Multi-stage: builder uses `oven/bun:1-alpine` to install + build, runtime stage drops to non-root `app` user, declares `VOLUME /app/data`, and exposes `3001`.

```bash
docker compose up -d --build
```

Maps host `8080` to container `3001`. Visit data persists in named volume `paskidev_data`.

## Project layout

```
src/
├── components/
│   ├── SolarSystem.jsx     # R3F scene: stars, planets, moons, comets, nebula, eclipse detection
│   ├── Console.jsx         # Glass console + command runner
│   ├── Menu.jsx            # Top-right nav buttons + side drawer (about/devlog/projects)
│   ├── LangSwitcher.jsx    # Pill switcher with sliding indicator (LTR-forced)
│   ├── Logo.jsx            # Top-left brand mark with neon glow
│   ├── Stack.jsx           # Bottom-right "built with" badge
│   ├── Visitors.jsx        # Bottom-right visitor counter (calls /api/visit)
│   ├── Copyright.jsx       # Bottom-center © with dynamic year
│   ├── CookieNotice.jsx    # Dismissible glass banner
│   └── Layout.jsx
├── pages/
│   └── SolarSystemPage.jsx # Mounts everything
├── i18n/
│   ├── en.js es.js ja.js ca.js zh.js ar.js uk.js
│   └── ...                 # Translation modules (about, devlog, projects, console, etc.)
├── i18n.js                 # Resource registration, cookie persistence, RTL handling
├── App.jsx
└── main.jsx
server.js                   # Bun runtime: static serve + visit counter
Dockerfile / docker-compose.yml / nginx.conf*
vite.config.js              # manualChunks: three / vendor / i18n / icons / app
```

`*` `nginx.conf` is unused by the current Bun runtime; kept for reference if switching to a static-only deploy.

## License

[MIT](LICENSE) — see file.

## Author

**Pasqual Peñalver Collado** ([PaskiDev](https://paski.dev)) — [GitHub](https://github.com/PaskiDev) · [GitLab](https://gitlab.com/PaskiDev) · [LinkedIn](https://www.linkedin.com/in/pasqual-penalver/)
