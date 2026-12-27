# paski.dev

Personal site of [PaskiDev](https://paski.dev) — notes on building database and
version-control engines, the public work, and a subscriber wall applied on the
server.

## Stack

- **Framework**: SvelteKit 2, Svelte 5 with runes
- **Runtime**: Node, via `@sveltejs/adapter-node`
- **Type**: Barlow for signage and body, IBM Plex Mono for figures, both self-hosted through `@fontsource`
- **Content**: the svitrio CMS Delivery API, with the copy baked into the bundle as a fallback
- **Tests**: Vitest, rendering components through `svelte/server`
- **Version control**: [`torii`](https://gitorii.com)

## Design

The interface is specified in
`docs/superpowers/specs/2026-10-09-y2k-mirrors-edge-design.md`: Mirror's Edge
structure over Frutiger Aero material, with one rule above the rest — red means
something you can act on, and appears nowhere else. `src/lib/palette.test.js`
parses `src/app.css` and fails if any token drops below its contrast floor.

## Routes

| Route | What it is |
| --- | --- |
| `/` | The void register: three notes as glass panels, the focus projects, links onward |
| `/notes` | Every note, at reading density |
| `/notes/[slug]` | One note. Gated passages arrive as a length and a rung, never as text |
| `/work` | The full table, grouped by owner and sorted by priority |
| `/about` | Bands of the about document, with the roles as a timeline |
| `/login` | Passwordless sign-in: an address in, a one-time link back |
| `/[ref]/verify` | Where a sign-in link lands |

## Content

`src/lib/server/cms.js` reads the CMS under two rules: the CMS can never take
the site down, so every read has a 2s timeout and falls back to the copy in
`src/lib/content.js`; and the public Delivery API serves everything published,
so nothing gated may ever be published — gated copy stays in draft.

## Local development

Requires Node 22 and pnpm 11.

```bash
pnpm install
pnpm dev          # vite dev server on http://localhost:5173
```

Other scripts:

```bash
pnpm test         # vitest, once
pnpm check        # svelte-check against jsconfig.json
pnpm build        # production build
pnpm preview      # serve the build
pnpm start        # node build/index.js
```

To see the site behave as it does when the CMS is unreachable, point it at a
dead address: `CMS_URL=http://127.0.0.1:1 pnpm dev`.

| Env var | Default | Purpose |
| --- | --- | --- |
| `CMS_URL` | `http://172.20.0.1:8100` | svitrio Delivery API base |
| `CMS_PROJECT` | `web` | Which CMS project to read |

## Version control

This repo uses [`torii`](https://gitorii.com), not `git`.

```bash
torii status                       # what changed
torii save <paths> -m "message"    # commit the named files
```

## Social card

`static/og.png` is the `og:image`, 1200x630. It is not generated at build time —
there is no rasteriser in the toolchain and adding one for a file that changes
twice a year is not worth the dependency. Instead the card is a route, `/og`,
built from the same tokens and the same Barlow webfont as the site, so what you
capture is what the site looks like.

To regenerate it after the name, the stack or the palette changes:

```bash
pnpm dev          # then open http://localhost:5173/og
```

Capture the `.card` element at exactly 1200x630 and save it as `static/og.png`.
In Chrome: devtools, pick the element, then "Capture node screenshot". The route
is `noindex`, carries no sentence, and names only the site, the stack and the
host, so one image serves all three locales instead of three.

### Note cards

Each note has its own card in each language, with its title and date, under
`static/og/<locale>/<slug>.png`. After adding a note or changing a title or a
date, draw the missing ones and commit them:

```bash
pnpm cards            # only what changed
pnpm cards --force    # all of them, after changing the palette or the fonts
```

It needs `google-chrome-stable` and ImageMagick. `pnpm test` fails when a card is
missing or out of date. The layout lives in `src/lib/server/card.js`.

## Content Security Policy

The policy lives in `svelte.config.js` rather than in the edge config, so
SvelteKit can hash its own inline bootstrap into it. Served from Caddy without
that hash the browser refuses the script and the app never hydrates — which is
invisible on a server-rendered site until you try to use anything interactive.

## Docker

The `Dockerfile` builds in one stage and runs `node build/index.js` in a slim
second one, listening on port 3001.

```bash
docker build -t paskidev-website .
docker run --rm -p 3001:3001 paskidev-website
```

## License

[Apache 2.0](LICENSE).

## Author

**Pasqual Peñalver Collado** ([PaskiDev](https://paski.dev)) —
[GitHub](https://github.com/PaskiDev) · [GitLab](https://gitlab.com/PaskiDev) ·
[LinkedIn](https://www.linkedin.com/in/pasqual-penalver/)
