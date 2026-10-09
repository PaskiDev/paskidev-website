# Design: the City of Glass skin

**Date:** 2026-10-09
**Status:** approved in conversation, pending written review
**Scope:** every route's presentation layer. No data, no routing, no content model.

## Why

The site reads as documentation: one column, hairlines instead of boxes, small
type, numbers in mono. That was a deliberate choice and it works, but it is not
the site Pasqual wants any more. He wants it to look like the operating system
that the city in *Mirror's Edge* would run — and he wants that fused with the
Y2K/Frutiger Aero material vocabulary of glass, gloss and reflection.

This is a visual rebuild. The information the site carries does not change, and
neither does the argument it makes: the numbers stay the first thing a reader
can check.

## The brief, in one paragraph

Mirror's Edge supplies the structure: matte white concrete, large flat planes,
hard-edged geometry, generous void, thin uppercase signage, and above all the
runner-vision rule — red appears on what you can act on, and on nothing else.
Y2K/Aero supplies the material: frosted glass, a glossy highlight, a 1px bevel,
soft lozenges. The fusion is a sterilised operating system for a city of glass:
glass surfaces floating over white concrete, urban signage for type, and red
reserved for action.

What this is explicitly **not**: a desktop with draggable windows, an imitated
title bar, a GeoCities pastiche, or a Neocities homage. Surfaces and signage,
not window chrome.

## Decisions taken

| Question | Decision |
| --- | --- |
| Y2K family | Frutiger Aero material, over Mirror's Edge structure |
| Theme | Keep all three states. Light is the city at noon, dark is the same city at night |
| Density | Two registers: the front page is void and signage, the inner routes keep today's reading density |
| Visual engine | CSS only. No skyline, no canvas, no WebGL |
| Type | Barlow for signage and body, IBM Plex Mono for figures. IBM Plex Sans is dropped |
| Motion | Runner vision only: red lights up on hover and focus. No decorative motion |
| Build shape | New tokens and primitives in `src/app.css`, plus two components for what genuinely repeats |

## Tokens

Light is the base and dark is the override, in the three states the site already
has: no `data-theme` follows the system, and an explicit one wins either way.
Every token is defined on bare `:root`, so nothing can be undefined in a mode
whose block does not mention it. That structure is unchanged — only the values
and two new token names.

### Light — the city at noon, ground `#f3f4f1`

| Token | Value | Contrast on ground |
| --- | --- | --- |
| `--bg` | `#f3f4f1` | — |
| `--surface` | `#ffffff` | — |
| `--fg` | `#16181a` | 16.12 |
| `--dim` | `#5c6166` | 5.67 |
| `--rule` | `#dfe1dc` | hairline |
| `--rule-lit` | `#c9ccc5` | hairline |
| `--act` | `#cc3019` | 4.75 |
| `--act-lit` | `#e8402a` | 3.66 |
| `--act-ink` | `#ffffff` | 5.24 on `--act` |
| `--glass` | `rgb(255 255 255 / 0.55)` | — |
| `--glass-edge` | `rgb(255 255 255 / 0.92)` | — |
| `--rank-focus` | `#2a2e33` | 12.38 |
| `--rank-active` | `#5c6166` | 5.67 |
| `--rank-side` | `#686e75` | 4.67 |

### Dark — the same city at night, ground `#121314`

| Token | Value | Contrast on ground |
| --- | --- | --- |
| `--bg` | `#121314` | — |
| `--surface` | `#1a1c1e` | — |
| `--fg` | `#e6e8e4` | 15.08 |
| `--dim` | `#8b9097` | 5.79 |
| `--rule` | `#24262a` | hairline |
| `--rule-lit` | `#33363b` | hairline |
| `--act` | `#ff4a32` | 5.56 |
| `--act-lit` | `#ff4a32` | 5.56 |
| `--act-ink` | `#16181a` | 5.32 on `--act` |
| `--glass` | `rgb(255 255 255 / 0.07)` | — |
| `--glass-edge` | `rgb(255 255 255 / 0.14)` | — |
| `--rank-focus` | `#d2d6d9` | 12.72 |
| `--rank-active` | `#9aa0a7` | 7.05 |
| `--rank-side` | `#8b9198` | 5.85 |

Every ratio above is measured, not estimated, and gets annotated in `app.css`
the way the current ratios are annotated today.

### Contrast on glass, which is a second ground

A `.pane` composites over the ground and therefore changes it. The day pane
lands on `#fafaf9` and every ratio rises, so it needs no attention. The night
pane lands on `#232424` and every ratio falls:

| Token | On `#121314` | On the night pane |
| --- | --- | --- |
| `--fg` | 15.08 | 12.62 |
| `--dim` | 5.79 | 4.84 |
| `--act` | 5.56 | 4.65 |
| `--rank-active` | 7.05 | 5.90 |
| `--rank-side` | 5.85 | 4.89 |

`--rank-side` is the reason it is `#8b9198` rather than the `#787e85` that would
have been enough on bare ground: at `#787e85` it measures 3.80 on the night pane
and fails. The cost is that `side` and `active` now sit 5.85 against 7.05, which
is a real but small difference — the stepped square is what actually separates
them, and the colour only reinforces it.

### Why there are two reds

`#e8402a` is the right red — it is the one the game lights its environment
with — and it fails as text on a white ground at 3.66. So the token splits.
`--act` is the text and link red, dark enough to pass at 4.75. `--act-lit` is
the signage red, used for 2px rules, marks and fills, where the threshold for a
non-text interface component is 3.0. At night both are the same value, because
the night ground gives `#ff4a32` 5.56 and no compromise is needed.

### Why `--act-ink` exists

The sign-in button is the only primary action on the site, so it is a real red
fill rather than an outline. White on the light fill is 5.24 and passes; white
on the night fill is 3.35 and does not. `--act-ink` is therefore white in light
and `#16181a` at night, which measures 5.32.

### What happened to `--link`

It is gone. Its three callers (`.link`, `.figures`, and the nav hover) split:
links take `--act`, and `.figures` moves to `--fg`, because a figure is the
argument and should never have worn the colour of a link.

### Type

```
--sans: 'Barlow', system-ui, -apple-system, sans-serif;
--mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
```

`@fontsource/barlow` is added at 400, 500 and 600. `@fontsource/ibm-plex-sans`
is removed from `package.json` and from the imports in
`src/routes/+layout.svelte`. `@fontsource/ibm-plex-mono` stays at 400 and 500.

`--column` stays at `44rem` and `--gutter` is unchanged. The front page's void
is vertical space and type scale, not a wider measure: a wider column would
make the text worse, not airier.

### Scale

| Role | Spec |
| --- | --- |
| Front-page signage | Barlow 600, 2.75rem, tracking `.14em`, uppercase |
| Sticky bar name | Barlow 500, 0.8125rem, tracking `.12em`, uppercase |
| Signal label | Barlow 500, 0.75rem, tracking `.18em`, uppercase |
| Note title, in a list | Barlow 500, 1.0625rem |
| Note title, on its page | Barlow 500, 1.5rem, `max-width: 34ch`, leading 1.28 |
| Body | Barlow 400, 0.9375rem, leading 1.55 |
| Figures, meta, mono | IBM Plex Mono 400, 0.8125rem |
| Error status | Barlow 600, 2.75rem, as signage |

## Material

Glass is a class, not a component, because it is applied to `<li>`, `<form>`,
`<section>` and `<div>` alike, and wrapping a list item in a component to give
it a background is worse than giving it a class.

```css
.pane {
	background: var(--glass);
	backdrop-filter: blur(18px) saturate(1.3);
	border-top: 1px solid var(--glass-edge);
	border-radius: 10px;
	box-shadow: 0 1px 0 rgb(0 0 0 / 0.06);
}

@supports not (backdrop-filter: blur(1px)) {
	.pane {
		background: var(--surface);
	}
}
```

The shadow is hard and short with no soft spread, because the light in the
reference is hard. The `@supports` fallback matters: without it, a browser that
cannot blur renders a nearly invisible translucent box rather than a surface.

### Where glass is allowed

**Glass is the interface; the hairline is the document.** `.pane` appears on the
sticky bar, on the front page's panels, and on actionable blocks. It never
appears inside a long text, where reading governs and 1px rules already do the
work. This single rule is what keeps the skin from turning every page into a
deck of cards.

## Motion

Runner vision, and nothing else.

```css
.lit {
	position: relative;
	transition: background-color 120ms linear;
}

.lit::before {
	content: '';
	position: absolute;
	inset: 0 auto 0 0;
	width: 2px;
	background: var(--act-lit);
	transform: scaleY(0);
	transform-origin: top;
	transition: transform 120ms linear;
}

.lit:hover::before,
.lit:focus-within::before {
	transform: scaleY(1);
}
```

On hover or focus the 2px rule grows downward in 120ms, the title takes `--act`,
and glass gains one step of opacity. Section contents enter once with a 6px
upward translate and a fade over 200ms. The section enters as one block: an
earlier draft of this line said "staggered", which the code never did, and the
line is corrected rather than the code, because staggering a two-section page
buys nothing. Under
`prefers-reduced-motion: reduce`, both the transitions and the entrance are
switched off; the colour change on hover remains, because it carries meaning.

## Components

Two, and only because they remove duplication that exists today.

### `src/lib/Signal.svelte`

The signage label that `.section-head` is on all seven routes: an uppercase
label, a 2px red mark on its left, and a 1px rule crossing the rest of the
width. It takes a label and an optional level, so `/work`'s group headings can
be a secondary signal instead of a second copy of the same CSS.

### `src/lib/NoteRow.svelte`

The note entry: title, summary, figures, meta. `src/routes/+page.svelte:20-29`
and `src/routes/notes/+page.svelte:17-25` are the same markup word for word
today; this is the fix for that, not a speculative abstraction.

## Primitives

Class names are kept so that a rename does not touch seven routes for nothing.

| Class | Change |
| --- | --- |
| `.mono` | unchanged in role: IBM Plex Mono, 0.8125rem |
| `.what` | Barlow on `--dim` |
| `.meta` | Barlow on `--dim`, mono size |
| `.figures` | mono on `--fg`, weight 500 |
| `.link` | 1px `--rule-lit` underline; hover and focus take `--act` on both text and rule |
| `.section-head` | removed; `Signal.svelte` takes its place, which is the one rename worth touching seven routes for |
| `[data-priority]` | moves out of `app.css` into `/work`'s scoped block, since `/work` is its only consumer. It becomes the three ink weights plus a 6px square in `::before` whose fill steps: solid, half, hollow |

### Why priority is not red

`focus`, `active` and `side` are states, not actions. Painting them red would
make red mean nothing, and the runner-vision rule is the strongest idea in the
whole design. So priority is carried by ink weight and by a stepped square,
which scans in one pass and leaves red alone.

## Layout furniture

`src/routes/+layout.svelte` already branches on `atHome`; the branch grows
teeth.

- **On `/`** the header is large signage with real air: the name in Barlow 600
  at 2.75rem with `.14em` tracking, the tagline and the stack below it in
  `--dim`. No glass.
- **Everywhere else** that header becomes a sticky glass bar, `position: sticky;
  top: 0`, with the name on the left as the way back and the nav on the right
  as glossy pills. A pill lights red on hover; the current route carries a 2px
  red mark beneath it instead of today's colour change.
- **`ThemeToggle.svelte`** keeps its logic untouched. Its existing 7px dot
  (`src/routes/+layout.svelte:120`) states which of the three modes is active by
  its fill: hollow for `system`, half for `light`, solid for `dark`.
- **Footer** keeps its shape: a 1px rule and four mono links.

## Routes

### `/`

The void register. Signage header, then the notes already arriving in
`data.notes` as numbered glass panels — `01`, `02`, `03` — each `.lit`, with the
title in Barlow 500 and the figures line beneath it.

The work section condenses to the `focus` priority items as signage rows, plus a
link to `/work` for the rest. **This moves content.** The front page carries the
full grouped table today. Nothing is deleted; the table lives at `/work`, which
is the page that exists for it. If the full table is wanted on the front page as
well, that is a one-line revert of this decision.

#### The baked fallback has no priority

Condensing the front page to the `focus` items exposes a latent bug. `BAKED_WORK`
in `src/lib/content.js` carries no `priority` field, and `src/lib/server/cms.js`
only assigns one to nodes that came from the CMS. So with the CMS down, `/work`
renders `work.priority.undefined` — the string map falls through to the key
itself — and a front page filtered on `focus` would render an empty section.

`cms.js:70-71` already states the rule this breaks: a fallback that renders half
a page is not one. So every `BAKED_WORK` entry gains a `priority`, and the front
page falls back to the first three work items if nothing carries `focus`. A new
`work.all` key is added to `DEFAULTS` for the link to `/work`.

### `/notes`

Density untouched. `Signal`, then a list of `NoteRow`, each entry `.lit` and
separated by a 1px `--rule`. No glass: this is document.

### `/work`

The four-column grid at `src/routes/work/+page.svelte:44` is kept, including both
responsive breakpoints, with `.lit` on each row. Its last column widens from `5rem`
to `5.5rem`: the priority cell now carries a 6px square and a `0.4rem` gap as well
as its word, and at `5rem` “active” wraps.
`.group-head` becomes a secondary `Signal`. Priority adopts the stepped square.

### `/notes/[slug]`

The title rises to Barlow 500 at 1.5rem with `max-width: 34ch`; figures sit
directly beneath it; the body stays at 66ch.

In `src/lib/Prose.svelte`, the `h3` moves from mono to Barlow 500 uppercase with
`.14em` tracking and keeps its top rule. `pre` stays a side rule rather than a
panel, under the glass rule above — so the comment at
`src/lib/Prose.svelte:76-77` is updated to explain the new rule instead of the
old one, not deleted.

The redacted-passage notice does move into a `.pane` with a red left rule,
because it carries the sign-in action.

### `/about`

The `8.5rem` band grid and the roles timeline are kept as they are. Only the
`label` type changes, to Barlow uppercase, and the colours move to the new
tokens.

### `/login`

The form moves into a `.pane`. The `input` takes a 1px border with an inner
gloss highlight (`inset 0 1px 0`), and its border takes `--act` on focus. The
submit button is a filled red action: `--act` ground with `--act-ink` text, in
both modes, measured at 5.24 and 5.32. The sign-out button stays an outline: it
is not the primary action on the page.

### `/[ref]/verify` and `+error.svelte`

Same shape as today: `Signal`, text, link. On the error page the status code is
used as large signage, which is what an urban notice panel does with a number.

## Infrastructure fixes carried by this work

These are in the path of the redesign, so they are part of it.

1. `src/app.html:7` pins `theme-color` to `#101211`, a colour from a palette two
   designs ago. It becomes two tags with `media="(prefers-color-scheme: ...)"`,
   carrying `#f3f4f1` and `#121314`.
2. The header comment at `src/app.css:1-5` states the current philosophy
   ("Documentation, not a landing page"). The philosophy changes, so the comment
   is rewritten rather than left to lie.
3. The scrollbar block at `src/app.css:74-110` is retuned to the new tokens. A
   change of values, not of structure.
4. `README.md` describes a React 19 + Three.js + Bun single-page site that no
   longer exists. It is rewritten to describe the actual SvelteKit site.

## Not in scope

`static/theme.js` and `ThemeToggle.svelte`'s logic, the load functions, the CMS
client, `src/lib/redact.js`, `src/lib/roles.js`, `src/lib/strings.js` and all
three test files. No new runtime dependency: the only package change is Barlow
in and IBM Plex Sans out.

## Verification

Nothing is called done before all of this passes, with output shown:

- `pnpm check` clean.
- `pnpm vitest run` green. `src/lib/Prose.test.js`, `src/lib/redact.test.js` and
  `src/lib/server/rich.test.js` are untouched, and `Prose.test.js` renders on
  the server, so it catches a broken body structure.
- Every contrast ratio in this spec recomputed and annotated in `app.css`.
- `prefers-reduced-motion: reduce` verified to switch off the `.lit` transitions
  and the section entrance.
- Rendering checked at 320px, 34rem and 40rem, the breakpoints `work` and
  `about` already use.
- With JavaScript off, the site stays readable and `ThemeToggle` simply does not
  render, which is its behaviour today.
- `.pane` checked in a browser without `backdrop-filter` support, so the
  `@supports` fallback is proven rather than assumed.
