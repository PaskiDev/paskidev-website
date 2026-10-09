# City of Glass Skin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reskin every route of paski.dev as the operating system of Mirror's Edge's City of Glass, built from Frutiger Aero material, without changing any data, routing or content model.

**Architecture:** The design system lives in tokens and primitives in `src/app.css`, which the seven routes already share through a common class vocabulary, so redefining it propagates the skin in one move. Two Svelte components are added for markup that genuinely repeats today — the signage heading and the note row. Glass is a class, not a component, because it is applied to `<li>`, `<form>`, `<section>` and `<div>` alike.

**Tech Stack:** SvelteKit 2, Svelte 5 runes, Vitest 4 with `svelte/server` rendering, `@fontsource/barlow`, `@fontsource/ibm-plex-mono`, pnpm 11, `torii` for version control.

**Spec:** `docs/superpowers/specs/2026-10-09-y2k-mirrors-edge-design.md`

## Global Constraints

- **`pnpm check` has a pre-existing baseline of 124 errors and 2 warnings.** The repo
  does not type-check clean and making it do so is not this plan's job. The bar for
  every task is that the count does not rise.
- **Version control is `torii`, never `git`.** Every commit step uses `torii save`. `git` is forbidden in commands, scripts and documentation.
- **No new runtime dependency.** The only package change in the whole plan is `@fontsource/barlow` in and `@fontsource/ibm-plex-sans` out.
- **CSS only.** No canvas, no WebGL, no skyline, no scene. The ambience comes from material, colour and type.
- **Red means action, and nothing else.** `--act` and `--act-lit` are used for links, hover, focus and the primary button. Priority, state and decoration never take red.
- **Glass is the interface; the hairline is the document.** `.pane` is allowed on the sticky bar, the front page's panels and actionable blocks. It never appears inside a long text.
- **Every token is defined on bare `:root`.** Nothing may be undefined in a mode whose block does not mention it.
- **Contrast floors:** 4.5 for any text, including text sitting on a `.pane`; 3.0 for a non-text interface component such as a 2px rule or a mark.
- **Exact token values are the spec's tables.** Copy them; do not re-derive them.
- **All motion is off under `prefers-reduced-motion: reduce`,** except the colour change on hover, which carries meaning.
- **Do not touch:** `static/theme.js`, `ThemeToggle.svelte`'s logic, any load function other than `src/routes/+page.server.js`, `src/lib/server/cms.js`, `src/lib/redact.js`, `src/lib/roles.js`, `src/lib/Prose.test.js`, `src/lib/redact.test.js`, `src/lib/server/rich.test.js`.
- **Class names are kept** so a rename does not touch seven routes. The one exception is `.section-head`, which becomes `Signal.svelte`.

## Review Focus

Five conditions the spec implies that no task would otherwise exercise. Each one has its test added to the task that owns the code.

1. **The CMS is down, so work items come from `BAKED_WORK`, which has no `priority`.** `/work` must not print `work.priority.undefined`, and the front page must not render an empty work section. → Task 7.
2. **A note has `figures: null`.** Neither the front-page panel nor `/notes` may render an empty figures line. → Task 5.
3. **A note has no `tag` and no `readtime`.** The meta line must not render as an empty paragraph or as a stray `·`. → Task 5.
4. **The browser has no `backdrop-filter`.** `.pane` must fall back to an opaque surface, not to a nearly invisible translucent box. → Task 2.
5. **The reader asked for reduced motion.** The `.lit` rule transition and the section entrance must be off, while the hover colour change stays. → Task 2.

---

### Task 1: The palette, pinned by a test that reads the stylesheet

A restyle has no natural unit test, so this task builds the one thing that can be tested and that actually matters: the palette's contrast. The test parses `src/app.css` itself, so it keeps failing if anyone later drifts a token below its floor.

**Files:**
- Create: `src/lib/palette.test.js`
- Modify: `src/app.css:1-66` (the header comment and the three `:root` blocks)
- Modify: `package.json` (add a `test` script)

**Interfaces:**
- Consumes: nothing.
- Produces: the token names every later task uses — `--bg`, `--surface`, `--fg`, `--dim`, `--rule`, `--rule-lit`, `--act`, `--act-lit`, `--act-ink`, `--glass`, `--glass-edge`, `--rank-focus`, `--rank-active`, `--rank-side`, `--sans`, `--mono`, `--column`, `--gutter`.

- [ ] **Step 1: Add the test script so every later task has one command to run**

In `package.json`, inside `"scripts"`, after the `"start"` line:

```json
		"test": "vitest run",
```

- [ ] **Step 2: Write the failing test**

Create `src/lib/palette.test.js`:

```js
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// The stylesheet is the source of truth, so the test reads it rather than a
// copy of the values: a token edited in app.css is a token this test sees.
const css = readFileSync(fileURLToPath(new URL('../app.css', import.meta.url)), 'utf8');

// Returns the body of the first block whose selector starts with `needle`,
// counting braces so a nested at-rule cannot end it early.
const blockAfter = (needle) => {
	const at = css.indexOf(needle);
	if (at === -1) throw new Error(`no block for ${needle}`);
	const open = css.indexOf('{', at);
	let depth = 0;
	for (let i = open; i < css.length; i += 1) {
		if (css[i] === '{') depth += 1;
		else if (css[i] === '}') {
			depth -= 1;
			if (depth === 0) return css.slice(open + 1, i);
		}
	}
	throw new Error(`unbalanced block for ${needle}`);
};

const tokens = (block) =>
	Object.fromEntries(
		[...block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()])
	);

const light = tokens(blockAfter(':root {'));
const dark = tokens(blockAfter(":root[data-theme='dark']"));
const systemDark = tokens(blockAfter(":root:not([data-theme='light'])"));

// WCAG relative luminance and contrast, so the numbers in the spec are the
// numbers the test checks.
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const rgb = (hex) => {
	const h = hex.replace('#', '');
	return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const lum = (hex) => {
	const [r, g, b] = rgb(hex);
	return 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(b / 255);
};
const ratio = (a, b) => {
	const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
};

// What a .pane actually does to the ground beneath it: a white wash at some
// alpha. Text inside a pane is read against this, not against --bg.
const washed = (ground, alpha) =>
	`#${rgb(ground)
		.map((c) => Math.round(alpha * 255 + (1 - alpha) * c).toString(16).padStart(2, '0'))
		.join('')}`;

const TEXT = ['--fg', '--dim', '--act', '--rank-focus', '--rank-active', '--rank-side'];

describe('palette', () => {
	it.each(TEXT)('light %s clears 4.5 against the ground', (name) => {
		expect(ratio(light[name], light['--bg'])).toBeGreaterThanOrEqual(4.5);
	});

	it.each(TEXT)('dark %s clears 4.5 against the ground', (name) => {
		expect(ratio(dark[name], dark['--bg'])).toBeGreaterThanOrEqual(4.5);
	});

	it('clears the 3.0 component floor for the signage red', () => {
		expect(ratio(light['--act-lit'], light['--bg'])).toBeGreaterThanOrEqual(3);
		expect(ratio(dark['--act-lit'], dark['--bg'])).toBeGreaterThanOrEqual(3);
	});

	it('keeps text legible on the night pane, which lightens the ground', () => {
		const ground = washed(dark['--bg'], 0.07);
		for (const name of ['--fg', '--dim', '--act', '--rank-active', '--rank-side']) {
			expect(ratio(dark[name], ground), name).toBeGreaterThanOrEqual(4.5);
		}
	});

	it('keeps text legible on the day pane', () => {
		const ground = washed(light['--bg'], 0.55);
		for (const name of TEXT) {
			expect(ratio(light[name], ground), name).toBeGreaterThanOrEqual(4.5);
		}
	});

	it('reads the filled action in both modes', () => {
		expect(ratio(light['--act-ink'], light['--act'])).toBeGreaterThanOrEqual(4.5);
		expect(ratio(dark['--act-ink'], dark['--act'])).toBeGreaterThanOrEqual(4.5);
	});

	it('sets Barlow as the sans and keeps Plex Mono for figures', () => {
		expect(light['--sans']).toContain('Barlow');
		expect(light['--sans']).not.toContain('IBM Plex Sans');
		expect(light['--mono']).toContain('IBM Plex Mono');
	});

	it('defines every token on bare :root, so no mode can leave one undefined', () => {
		for (const name of Object.keys(dark)) expect(light, name).toHaveProperty(name);
	});

	it('keeps the system-dark block and the explicit-dark block identical', () => {
		expect(systemDark).toEqual(dark);
	});
});
```

- [ ] **Step 3: Run the test to verify it fails**

Run: `pnpm test src/lib/palette.test.js`
Expected: FAIL. The first failures come from `blockAfter` or from `--act-ink`, `--surface`, `--act-lit` and `--rank-*` not existing yet, and from `--sans` still naming IBM Plex Sans.

- [ ] **Step 4: Rewrite the header comment and the three `:root` blocks**

Replace `src/app.css:1-66` — that is, the opening comment through the end of the `:root[data-theme='dark']` block — with this. Nothing below line 66 is touched in this task.

```css
/*
 * The operating system of a city of glass. Matte white concrete, large flat
 * planes, hard-edged geometry and thin uppercase signage from Mirror's Edge;
 * frosted glass, a gloss highlight and a 1px bevel from Frutiger Aero. Red is
 * reserved for what you can act on, and appears nowhere else — that rule is
 * what keeps the skin from turning into decoration.
 */
/* Light is the base and dark is the override, in three states: no data-theme
 * follows the system, and an explicit one wins in either direction. Every token
 * is defined on bare :root, so nothing can end up undefined in a mode whose
 * block does not mention it. src/lib/palette.test.js enforces that, and every
 * contrast ratio annotated below. */
:root {
	--bg: #f3f4f1;
	--surface: #ffffff;
	--fg: #16181a;
	--dim: #5c6166;
	--rule: #dfe1dc;
	--rule-lit: #c9ccc5;

	/* Two reds. #e8402a is the red the game lights its world with, and it fails
	   as text on a white ground at 3.66; --act is the text and link red, --act-lit
	   is the signage red for 2px rules, marks and fills, where the floor for a
	   non-text component is 3.0. */
	--act: #cc3019;
	--act-lit: #e8402a;
	--act-ink: #ffffff;

	--glass: rgb(255 255 255 / 0.55);
	--glass-edge: rgb(255 255 255 / 0.92);

	--rank-focus: #2a2e33;
	--rank-active: #5c6166;
	--rank-side: #686e75;

	--sans: 'Barlow', system-ui, -apple-system, sans-serif;
	--mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

	--column: 44rem;
	--gutter: clamp(1.25rem, 5vw, 2.5rem);

	color-scheme: light;
}

/* Contrast against each ground, measured rather than judged.
   light — fg 16.12, dim 5.67, act 4.75, act-lit 3.66 (component),
           ranks 12.38 / 5.67 / 4.67, act-ink 5.24 on --act
   dark  — fg 15.08, dim 5.79, act 5.56, ranks 12.72 / 7.05 / 5.85,
           act-ink 5.32 on --act
   dark, on the pane ground #232424 — fg 12.62, dim 4.84, act 4.65,
           ranks 5.90 / 4.89. That last column is why --rank-side is #8b9198
           and not the #787e85 that bare ground alone would have allowed. */
@media (prefers-color-scheme: dark) {
	:root:not([data-theme='light']) {
		--bg: #121314;
		--surface: #1a1c1e;
		--fg: #e6e8e4;
		--dim: #8b9097;
		--rule: #24262a;
		--rule-lit: #33363b;

		--act: #ff4a32;
		--act-lit: #ff4a32;
		--act-ink: #16181a;

		--glass: rgb(255 255 255 / 0.07);
		--glass-edge: rgb(255 255 255 / 0.14);

		--rank-focus: #d2d6d9;
		--rank-active: #9aa0a7;
		--rank-side: #8b9198;

		color-scheme: dark;
	}
}

:root[data-theme='dark'] {
	--bg: #121314;
	--surface: #1a1c1e;
	--fg: #e6e8e4;
	--dim: #8b9097;
	--rule: #24262a;
	--rule-lit: #33363b;

	--act: #ff4a32;
	--act-lit: #ff4a32;
	--act-ink: #16181a;

	--glass: rgb(255 255 255 / 0.07);
	--glass-edge: rgb(255 255 255 / 0.14);

	--rank-focus: #d2d6d9;
	--rank-active: #9aa0a7;
	--rank-side: #8b9198;

	color-scheme: dark;
}
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `pnpm test src/lib/palette.test.js`
Expected: PASS, all cases.

- [ ] **Step 6: Run the whole suite, which must still be green**

Run: `pnpm test`
Expected: PASS. `Prose.test.js`, `redact.test.js` and `rich.test.js` do not read colours.

- [ ] **Step 7: Commit**

```bash
torii save package.json src/app.css src/lib/palette.test.js -m "feat(theme): the City of Glass palette, with its contrast pinned by a test"
```

---

### Task 2: Material and motion

The glass recipe, the runner-vision rule and the reduced-motion switch. Three of the five Review Focus conditions are structural facts about the stylesheet rather than behaviours a node test can observe, so this task's test asserts their presence in `app.css`. That is a weaker kind of test than a behavioural one, and it is stated as such: it catches a deletion or a refactor that drops the fallback, which is the actual risk.

**Files:**
- Modify: `src/app.css` (append a material section after the `:root` blocks; retune the scrollbar block)
- Modify: `src/lib/palette.test.js` (add a `material` describe block)

**Interfaces:**
- Consumes: every token from Task 1.
- Produces: the classes `.pane` and `.lit`, used by Tasks 6, 8, 9, 10, 11 and 13.

- [ ] **Step 1: Write the failing test**

Append to `src/lib/palette.test.js`:

```js
describe('material', () => {
	it('falls back to an opaque surface where backdrop-filter is unsupported', () => {
		const fallback = blockAfter('@supports not (backdrop-filter: blur(1px))');
		expect(fallback).toContain('.pane');
		expect(fallback).toContain('var(--surface)');
	});

	it('lights the runner rule in the signage red', () => {
		expect(blockAfter('.lit::before')).toContain('var(--act-lit)');
	});

	it('switches the motion off when the reader asks for less', () => {
		const reduced = blockAfter('@media (prefers-reduced-motion: reduce)');
		expect(reduced).toContain('transition: none');
		expect(reduced).toContain('.lit::before');
	});

	it('keeps glass off the body of a note', () => {
		// Prose draws with rules, never with a panel. A .pane inside it would
		// break the one rule that keeps the skin readable.
		const prose = readFileSync(
			fileURLToPath(new URL('./Prose.svelte', import.meta.url)),
			'utf8'
		);
		expect(prose).not.toContain('pane');
	});
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm test src/lib/palette.test.js`
Expected: FAIL with `no block for @supports not (backdrop-filter: blur(1px))`.

- [ ] **Step 3: Add the material section to `src/app.css`**

Insert immediately after the `:root[data-theme='dark']` block and before the `*, *::before, *::after` reset:

```css
/* ---------------------------------------------------------------------------
 * Material. One recipe for glass, one rule for what can be acted on.
 * ------------------------------------------------------------------------ */

/* Glass is a class and not a component because it lands on <li>, <form>,
   <section> and <div> alike. The shadow is hard and short with no soft spread:
   the light in the reference is hard, and a soft shadow reads as a card. */
.pane {
	background: var(--glass);
	backdrop-filter: blur(18px) saturate(1.3);
	border-top: 1px solid var(--glass-edge);
	border-radius: 10px;
	box-shadow: 0 1px 0 rgb(0 0 0 / 0.06);
}

/* Without this, a browser that cannot blur renders a nearly invisible
   translucent box instead of a surface. */
@supports not (backdrop-filter: blur(1px)) {
	.pane {
		background: var(--surface);
	}
}

/* Runner vision: the 2px rule grows down the left edge of whatever you can
   act on. It is the only moving part of the site. */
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

.lit:hover .link,
.lit:focus-within .link {
	color: var(--act);
	border-bottom-color: var(--act);
}

/* The entrance, once, on first paint. */
.enter {
	animation: rise 200ms ease-out both;
}

@keyframes rise {
	from {
		opacity: 0;
		transform: translateY(6px);
	}
}

/* The colour change survives, because it carries meaning. Everything that
   moves does not. */
@media (prefers-reduced-motion: reduce) {
	.lit,
	.lit::before,
	.enter {
		transition: none;
		animation: none;
	}

	.lit::before {
		transform: scaleY(1);
		opacity: 0;
	}

	.lit:hover::before,
	.lit:focus-within::before {
		opacity: 1;
	}
}
```

- [ ] **Step 4: Retune the scrollbar block to the new tokens**

In `src/app.css`, inside `::-webkit-scrollbar-thumb`, the `border: 3px solid var(--bg)` and `background: var(--rule-lit)` already read from tokens and need no edit. Change only the hover, which should light like everything else:

```css
::-webkit-scrollbar-thumb:hover {
	background: var(--act-lit);
}
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `pnpm test src/lib/palette.test.js`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
torii save src/app.css src/lib/palette.test.js -m "feat(theme): glass material and the runner-vision rule"
```

---

### Task 3: Barlow in, IBM Plex Sans out

**Files:**
- Modify: `package.json`
- Modify: `src/routes/+layout.svelte:2-7` (the font imports)

**Interfaces:**
- Consumes: `--sans` from Task 1, which already names Barlow.
- Produces: the three Barlow weights every later task's type specs assume — 400, 500, 600.

- [ ] **Step 1: Swap the package**

Run: `pnpm remove @fontsource/ibm-plex-sans && pnpm add -D @fontsource/barlow`

- [ ] **Step 2: Swap the imports**

In `src/routes/+layout.svelte`, replace the three `ibm-plex-sans` imports with Barlow's, keeping the two mono imports:

```js
	import '@fontsource/barlow/400.css';
	import '@fontsource/barlow/500.css';
	import '@fontsource/barlow/600.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
```

- [ ] **Step 3: Verify no import of the removed package survives**

Run: `grep -rn "ibm-plex-sans" src package.json`
Expected: no output. A surviving import would fail the build, not the test suite.

- [ ] **Step 4: Verify the build resolves the new font**

Run: `pnpm build`
Expected: completes without an unresolved-import error. The CSP in `svelte.config.js` sets `font-src: self`, and `@fontsource` files are bundled, so no policy change is needed.

- [ ] **Step 5: Run the suite**

Run: `pnpm test`
Expected: PASS, including the palette test's assertion that `--sans` names Barlow and not IBM Plex Sans.

- [ ] **Step 6: Commit**

```bash
torii save package.json pnpm-lock.yaml src/routes/+layout.svelte -m "feat(type): Barlow for signage and body, Plex Mono kept for figures"
```

---

### Task 4: `Signal.svelte`, the signage heading

Replaces `.section-head`, which is three lines of the same markup in all seven routes. `.section-head` itself stays in `app.css` until Task 14, so that no intermediate commit renders an unstyled heading.

**Files:**
- Create: `src/lib/Signal.svelte`
- Create: `src/lib/Signal.test.js`

**Interfaces:**
- Consumes: `--act-lit`, `--rule`, `--dim`, `--sans` from Task 1.
- Produces: `Signal` with props `{ label: string, tag?: string = 'h2', level?: 'primary' | 'secondary' = 'primary' }`. Tasks 8 to 13 all import it as `import Signal from '$lib/Signal.svelte'`.

- [ ] **Step 1: Write the failing test**

Create `src/lib/Signal.test.js`:

```js
import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Signal from './Signal.svelte';

// Svelte 5 stamps hydration markers between text parts on the server, so the
// assertions read the markup with those stripped out.
const html = (props) => render(Signal, { props }).body.replace(/<!--.*?-->/g, '');

describe('Signal', () => {
	it('renders the label in an h2 by default', () => {
		const out = html({ label: 'Notes' });
		expect(out).toMatch(/<h2[^>]*>/);
		expect(out).toContain('Notes');
	});

	it('takes another tag, so a group heading does not break heading order', () => {
		expect(html({ label: 'With Syrakon', tag: 'h3' })).toMatch(/<h3[^>]*>/);
	});

	it('states its level on the element, so CSS can size the two differently', () => {
		expect(html({ label: 'With Syrakon', tag: 'h3', level: 'secondary' })).toContain(
			'data-level="secondary"'
		);
		expect(html({ label: 'Notes' })).toContain('data-level="primary"');
	});

	it('hides the signage mark from a screen reader', () => {
		expect(html({ label: 'Work' })).toContain('aria-hidden="true"');
	});
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm test src/lib/Signal.test.js`
Expected: FAIL, cannot resolve `./Signal.svelte`.

- [ ] **Step 3: Write the component**

Create `src/lib/Signal.svelte`:

```svelte
<script>
	// A label over a hairline with the signage mark on its left. Seven routes
	// carried this same markup as `.section-head`; this is the one rename worth
	// touching all of them for.
	//
	// `tag` exists because /work needs a secondary signal for its group headings
	// and a component that hardcoded h2 would break the heading order.
	let { label, tag = 'h2', level = 'primary' } = $props();
</script>

<svelte:element this={tag} class="signal" data-level={level}>
	<span class="mark" aria-hidden="true"></span>
	<span class="label">{label}</span>
</svelte:element>

<style>
	.signal {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--rule);
		color: var(--dim);
		font-family: var(--sans);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}

	/* The mark is signage furniture, not an action, so it is ink and not red:
	   red is reserved for what the reader can act on, and a heading is not.
	   Three ranks of mark — ink, faint, red — keep that distinction legible.
	   2px wide, like the runner rule. */
	.mark {
		flex: none;
		width: 2px;
		height: 0.75rem;
		background: var(--fg);
	}

	.signal[data-level='secondary'] {
		margin-top: 1.6rem;
		padding-bottom: 0.5rem;
		border-bottom: 0;
		letter-spacing: 0.1em;
	}

	.signal[data-level='secondary'] .mark {
		height: 0.6rem;
		background: var(--rule-lit);
	}
</style>
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `pnpm test src/lib/Signal.test.js`
Expected: PASS, four cases.

- [ ] **Step 5: Commit**

```bash
torii save src/lib/Signal.svelte src/lib/Signal.test.js -m "feat(ui): a signage heading, replacing seven copies of section-head"
```

---

### Task 5: `NoteRow.svelte`, the note entry

`src/routes/+page.svelte:20-29` and `src/routes/notes/+page.svelte:17-25` are the same markup word for word today. This is the fix for that duplication, and it is where Review Focus items 2 and 3 are pinned.

**Files:**
- Create: `src/lib/NoteRow.svelte`
- Create: `src/lib/NoteRow.test.js`

**Interfaces:**
- Consumes: `.lit`, `.link`, `.what`, `.figures`, `.meta`, `.mono`.
- Produces: `NoteRow` with props `{ note: { slug, title, summary, figures, tag, readtime }, strings: Record<string, string>, index?: number | null = null }`. Tasks 8 and 9 import it as `import NoteRow from '$lib/NoteRow.svelte'`.

- [ ] **Step 1: Write the failing test**

Create `src/lib/NoteRow.test.js`:

```js
import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import NoteRow from './NoteRow.svelte';

const strings = { 'notes.readtime': 'min read' };

const html = (note, extra = {}) =>
	render(NoteRow, { props: { note, strings, ...extra } }).body.replace(/<!--.*?-->/g, '');

const full = {
	slug: 'a-commit-costs-25-kb',
	title: 'A commit costs 25 KB, not a row',
	summary: 'The unit that costs is the commit.',
	figures: '25 KB / commit',
	tag: 'arkeion',
	readtime: 4
};

describe('NoteRow', () => {
	it('links the title to the note', () => {
		const out = html(full);
		expect(out).toContain('href="/notes/a-commit-costs-25-kb"');
		expect(out).toContain('A commit costs 25 KB, not a row');
	});

	it('marks the row as something you can act on', () => {
		expect(html(full)).toMatch(/class="[^"]*\blit\b/);
	});

	it('draws the figures line when there is one', () => {
		expect(html(full)).toContain('25 KB / commit');
	});

	it('draws no figures line when figures is null', () => {
		const out = html({ ...full, figures: null });
		expect(out).not.toMatch(/class="[^"]*\bfigures\b/);
	});

	it('joins the tag and the reading time with one separator', () => {
		expect(html(full)).toContain('arkeion · 4 min read');
	});

	it('draws the tag alone when there is no reading time', () => {
		const out = html({ ...full, readtime: null });
		expect(out).toContain('arkeion');
		expect(out).not.toContain('·');
	});

	it('draws no meta line at all when there is neither', () => {
		const out = html({ ...full, tag: '', readtime: null });
		expect(out).not.toMatch(/class="[^"]*\bmeta\b/);
	});

	it('zero-pads the count when it is given one, and omits it otherwise', () => {
		expect(html(full, { index: 2 })).toContain('02');
		expect(html(full)).not.toMatch(/class="[^"]*\bcount\b/);
	});

	it('wears glass only when asked', () => {
		expect(html(full, { glass: true })).toMatch(/class="[^"]*\bpane\b/);
		expect(html(full)).not.toMatch(/class="[^"]*\bpane\b/);
	});
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm test src/lib/NoteRow.test.js`
Expected: FAIL, cannot resolve `./NoteRow.svelte`.

- [ ] **Step 3: Write the component**

Create `src/lib/NoteRow.svelte`:

```svelte
<script>
	// One note as it appears in a list. The front page and /notes carried this
	// markup word for word; `index` is the only difference between them, and it
	// is what turns the front page's three entries into numbered signage.
	let { note, strings, index = null, glass = false } = $props();

	// Built here rather than in the template so that a note with neither a tag
	// nor a reading time renders no element at all, instead of an empty
	// paragraph or a stray separator.
	const meta = $derived(
		[note.tag, note.readtime ? `${note.readtime} ${strings['notes.readtime']}` : null]
			.filter(Boolean)
			.join(' · ')
	);
</script>

<li class="row lit" class:pane={glass}>
	{#if index !== null}
		<span class="count mono">{String(index).padStart(2, '0')}</span>
	{/if}
	<h3 class="title"><a class="link" href="/notes/{note.slug}">{note.title}</a></h3>
	<p class="what">{note.summary}</p>
	{#if note.figures}<p class="figures">{note.figures}</p>{/if}
	{#if meta}<p class="meta">{meta}</p>{/if}
</li>

<style>
	.row {
		padding: 1.4rem 0 1.4rem 1rem;
		border-bottom: 1px solid var(--rule);
	}

	/* On the front page a row is signage and wears glass, so it loses the
	   hairline it uses as a document row. */
	.row.pane {
		padding: 1.3rem 1.2rem;
		border-bottom: 0;
	}

	.count {
		display: block;
		margin-bottom: 0.4rem;
		color: var(--dim);
		letter-spacing: 0.12em;
	}

	.title {
		font-family: var(--sans);
		font-size: 1.0625rem;
		font-weight: 500;
	}

	.what {
		max-width: 62ch;
		margin-top: 0.35rem;
	}

	.figures {
		margin-top: 0.6rem;
	}

	.meta {
		margin-top: 0.35rem;
	}
</style>
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `pnpm test src/lib/NoteRow.test.js`
Expected: PASS, nine cases.

- [ ] **Step 5: Commit**

```bash
torii save src/lib/NoteRow.svelte src/lib/NoteRow.test.js -m "feat(ui): one note row, instead of the same markup in two routes"
```

---

### Task 6: Layout furniture — signage on the front, a sticky glass bar everywhere else

**Files:**
- Modify: `src/routes/+layout.svelte:29-55` (the markup) and `:57-168` (the styles)

**Interfaces:**
- Consumes: `.pane`, `.lit`, every token, and the `atHome` derived value that already exists at `src/routes/+layout.svelte:27`.
- Produces: nothing other tasks import. The `nav :global(.theme)` rules keep `ThemeToggle.svelte` styled without changing its logic.

- [ ] **Step 1: Replace the markup**

In `src/routes/+layout.svelte`, replace the `<header>` element with this. The `atHome` branch, the `NAV` array and the footer keep their current structure.

```svelte
	<header class:signage={atHome} class:bar={!atHome} class:pane={!atHome}>
		{#if atHome}
			<h1>{s['site.name']}</h1>
			<p class="sub">{s['site.tagline']}</p>
			<p class="stack mono">{s['site.stack']}</p>
		{:else}
			<a class="back" href="/">{s['site.name']}</a>
		{/if}

		<nav>
			{#each NAV as item (item.href)}
				<a
					class="pill"
					href={item.href}
					aria-current={page.url.pathname.startsWith(item.href) ? 'page' : undefined}
				>
					{item.label}
				</a>
			{/each}
			<ThemeToggle {strings} />
		</nav>
	</header>
```

- [ ] **Step 2: Replace the styles**

Replace the whole `<style>` block of `src/routes/+layout.svelte` with:

```svelte
<style>
	.page {
		max-width: var(--column);
		margin: 0 auto;
		padding: clamp(3rem, 10vh, 5rem) var(--gutter) 4rem;
	}

	/* On the front page the header is signage with real air around it: the void
	   register. No glass — glass is for the interface, and this is a sign. */
	.signage h1 {
		font-size: 2.75rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		line-height: 1.05;
		text-transform: uppercase;
	}

	.signage .sub {
		margin-top: 1.1rem;
		max-width: 46ch;
		color: var(--dim);
	}

	.signage .stack {
		margin-top: 0.5rem;
		color: var(--dim);
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.signage nav {
		margin-top: 2.6rem;
	}

	/* Everywhere else that same header is the way back, and it follows the
	   reader down the page. */
	.bar {
		position: sticky;
		top: 0;
		z-index: 2;
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem 1rem;
		align-items: center;
		justify-content: space-between;
		margin: 0 calc(var(--gutter) * -0.5);
		padding: 0.7rem calc(var(--gutter) * 0.5);
	}

	.back {
		color: var(--fg);
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.back:hover {
		color: var(--act);
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		align-items: center;
	}

	/* Glossy pills: the Aero half of the fusion, sized so they read as controls
	   rather than as buttons shouting for a click. */
	.pill,
	nav :global(.theme) {
		position: relative;
		padding: 0.3rem 0.65rem;
		border: 1px solid transparent;
		border-radius: 999px;
		color: var(--dim);
		font-family: var(--sans);
		font-size: 0.8125rem;
		letter-spacing: 0.06em;
		transition:
			color 120ms linear,
			background-color 120ms linear,
			border-color 120ms linear;
	}

	.pill:hover,
	nav :global(.theme:hover) {
		background: var(--glass);
		border-color: var(--glass-edge);
		box-shadow: inset 0 1px 0 var(--glass-edge);
		color: var(--act);
	}

	/* The current route carries a 2px mark beneath it, not a colour change: the
	   colour is spoken for. */
	.pill[aria-current='page'] {
		color: var(--fg);
	}

	.pill[aria-current='page']::after {
		content: '';
		position: absolute;
		inset: auto 0.65rem -1px 0.65rem;
		height: 2px;
		background: var(--act-lit);
	}

	nav :global(.theme) {
		background: none;
		cursor: pointer;
	}

	/* The dot states which of the three modes is live by its fill: hollow for
	   system, half for light, solid for dark. */
	nav :global(.theme::before) {
		content: '';
		display: inline-block;
		width: 7px;
		height: 7px;
		margin-right: 0.45rem;
		border: 1px solid currentColor;
		border-radius: 50%;
		vertical-align: baseline;
		background: linear-gradient(to right, currentColor 50%, transparent 50%);
	}

	:global(:root:not([data-theme])) nav :global(.theme::before) {
		background: none;
	}

	:global(:root[data-theme='dark']) nav :global(.theme::before) {
		background: currentColor;
	}

	footer {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
		margin-top: 3.25rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--rule);
		color: var(--dim);
	}

	footer a:hover {
		color: var(--act);
	}
</style>
```

- [ ] **Step 3: Verify the types and the markup still compile**

Run: `pnpm check`
Expected: no new problems. `svelte-check` reports 124 errors and 2 warnings on this
repo before any of this work, almost all of them implicit-`any` and string-index
complaints in existing routes. The bar is that the count does not rise — a
`svelte:element` mistake or an unknown prop would surface as a new entry.

- [ ] **Step 4: Look at it in a browser, at the front and at an inner route**

Run: `pnpm dev`
Check, at `/` and at `/notes`: the front page shows large uppercase signage and no glass; `/notes` shows a sticky glass bar that stays put while the page scrolls; a nav pill glosses and turns red on hover; the current route carries a red 2px mark; the theme dot's fill changes as the toggle cycles system, light and dark.

- [ ] **Step 5: Run the suite and commit**

Run: `pnpm test`
Expected: PASS.

```bash
torii save src/routes/+layout.svelte -m "feat(layout): signage on the front, a sticky glass bar on every other route"
```

---

### Task 7: Give the baked work items a priority

Review Focus item 1. With the CMS down, `BAKED_WORK` carries no `priority`, so `/work` renders `work.priority.undefined` and a front page filtered on `focus` would render an empty section. `src/lib/server/cms.js:70-71` already states the rule this breaks: a fallback that renders half a page is not one.

**Files:**
- Modify: `src/lib/content.js:48-55` (the `WORK` array)
- Modify: `src/lib/strings.js` (add `work.all`)
- Create: `src/lib/content.test.js`

**Interfaces:**
- Consumes: the `PRIORITY` vocabulary `['focus', 'active', 'side']` already defined at `src/lib/server/cms.js:51`.
- Produces: `WORK` entries each carrying `priority`, which Task 8 filters on, and the string key `work.all`, which Task 8 renders.

- [ ] **Step 1: Write the failing test**

Create `src/lib/content.test.js`:

```js
import { describe, expect, it } from 'vitest';
import { NOTES, WORK } from './content.js';
import { DEFAULTS } from './strings.js';

// The CMS is allowed to be down. When it is, these are the objects the
// templates render, so they have to carry every field the templates read.
describe('baked content', () => {
	it('gives every work item a priority from the known vocabulary', () => {
		for (const item of WORK) {
			expect(['focus', 'active', 'side'], item.name).toContain(item.priority);
		}
	});

	it('has a string for every priority it uses, so no raw key can reach a page', () => {
		for (const item of WORK) {
			expect(DEFAULTS, item.name).toHaveProperty(`work.priority.${item.priority}`);
		}
	});

	it('carries at least one focus item, so the front page is never empty', () => {
		expect(WORK.some((item) => item.priority === 'focus')).toBe(true);
	});

	it('names the link to the full table', () => {
		expect(DEFAULTS).toHaveProperty('work.all');
	});

	it('gives every note the fields a list row reads', () => {
		for (const note of NOTES) {
			expect(note.slug, note.title).toBeTruthy();
			expect(note).toHaveProperty('summary');
			expect(note).toHaveProperty('figures');
		}
	});
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm test src/lib/content.test.js`
Expected: FAIL. The priority cases fail with `undefined`, and `work.all` is absent.

- [ ] **Step 3: Add the priorities**

Replace the `WORK` array in `src/lib/content.js` with:

```js
// Public and live. Descriptions want your own words — `inro` especially.
//
// `priority` is not decoration: it sorts the list, and the front page shows only
// the `focus` items. It is carried here too because the CMS is allowed to be
// down, and a fallback that renders half a page is not one.
export const WORK = [
	{
		name: 'arkeion',
		line: 'Versioned, audited database engine',
		lang: 'Rust',
		host: 'arkeion.tech',
		priority: 'focus'
	},
	{
		name: 'svitrio',
		line: 'Multi-tenant business platform',
		lang: 'Go',
		host: 'svitrio.com',
		priority: 'focus'
	},
	{
		name: 'quota',
		line: 'Usage-based billing and quotas',
		lang: 'Go',
		host: 'quota.at',
		priority: 'active'
	},
	{ name: 'inro', line: 'Engine', lang: 'Rust', host: 'inro.syrakon.com', priority: 'active' },
	{
		name: 'rumb',
		line: 'Logbook of a browser being built',
		lang: '—',
		host: 'rumb.net',
		priority: 'side'
	},
	{
		name: 'ai.paski.dev',
		line: 'Model catalogue',
		lang: '—',
		host: 'ai.paski.dev',
		priority: 'side'
	}
];
```

- [ ] **Step 4: Add the string**

In `src/lib/strings.js`, directly after the `'notes.all'` line:

```js
	'work.all': 'all work',
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `pnpm test src/lib/content.test.js`
Expected: PASS, five cases.

- [ ] **Step 6: Commit**

```bash
torii save src/lib/content.js src/lib/strings.js src/lib/content.test.js -m "fix(content): give the baked work items a priority, so a dead CMS cannot print a raw key"
```

---

### Task 8: The front page — the void register

**Files:**
- Modify: `src/routes/+page.server.js` (whole file)
- Modify: `src/routes/+page.svelte` (whole file)

**Interfaces:**
- Consumes: `Signal` from Task 4, `NoteRow` from Task 5 with its `glass` prop, `WORK[].priority` from Task 7, the `work.all` string from Task 7, `.pane` and `.lit` from Task 2.
- Produces: `data.focus`, an array of work items, read only by this page.

- [ ] **Step 1: Narrow the load**

Replace `src/routes/+page.server.js` with:

```js
import { content } from '$lib/server/cms.js';

export const load = async ({ fetch }) => {
	const { notes, work, live } = await content(fetch);

	// The front page is the void register: three notes, and only the projects
	// that have focus. The full grouped table is /work's job. The fallback is
	// not decoration — if nothing is marked focus, an empty section here would
	// read as a broken page rather than as a short one.
	const focus = work.filter((item) => item.priority === 'focus');

	return {
		notes: notes.slice(0, 3),
		focus: focus.length ? focus : work.slice(0, 3),
		live
	};
};
```

- [ ] **Step 2: Rewrite the page**

Replace `src/routes/+page.svelte` with:

```svelte
<script>
	import NoteRow from '$lib/NoteRow.svelte';
	import Signal from '$lib/Signal.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>PaskiDev</title>
	<meta
		name="description"
		content="Pasqual Peñalver. Database and version-control engines in Rust and Go. Notes, with the numbers."
	/>
</svelte:head>

<section class="enter">
	<Signal label={s['section.notes']} />
	<ul class="panels">
		{#each data.notes as note, at (note.slug)}
			<NoteRow {note} strings={s} index={at + 1} glass />
		{/each}
	</ul>
	<p class="more mono"><a class="link" href="/notes">{s['notes.all']}</a></p>
</section>

<section class="enter">
	<Signal label={s['section.work']} />
	<ul class="focus">
		{#each data.focus as item (item.name)}
			<li class="lit">
				{#if item.host}
					<a class="link name" href="https://{item.host}">{item.name}</a>
				{:else}
					<span class="name">{item.name}</span>
				{/if}
				<p class="what">{item.line}</p>
				<p class="meta">{item.lang}</p>
			</li>
		{/each}
	</ul>
	<p class="more mono"><a class="link" href="/work">{s['work.all']}</a></p>
</section>

<style>
	section {
		margin-top: 4.5rem;
	}

	/* The three notes are the signage of the front page, so they are the only
	   place a note row wears glass. The material itself comes from NoteRow's
	   `glass` prop, which puts `.pane` on the row — repeating the recipe here
	   would drift from it the first time the material changes. */
	.panels {
		display: grid;
		gap: 0.6rem;
		margin-top: 1.4rem;
	}

	.focus {
		display: grid;
		gap: 0.2rem;
		margin-top: 1.4rem;
	}

	.focus li {
		padding: 0.8rem 0 0.8rem 1rem;
		border-bottom: 1px solid var(--rule);
	}

	.name {
		font-family: var(--sans);
		font-size: 1.0625rem;
		font-weight: 500;
		letter-spacing: 0.04em;
	}

	.focus .what {
		margin-top: 0.2rem;
	}

	.focus .meta {
		margin-top: 0.2rem;
	}

	.more {
		margin-top: 1.2rem;
	}
</style>
```

- [ ] **Step 3: Verify the types**

Run: `pnpm check`
Expected: no new problems. `svelte-check` reports 124 errors and 2 warnings on this
repo before any of this work, almost all of them implicit-`any` and string-index
complaints in existing routes. The bar is that the count does not rise — a
`svelte:element` mistake or an unknown prop would surface as a new entry.

- [ ] **Step 4: Prove the fallback by hand**

Run: `CMS_URL=http://127.0.0.1:1 pnpm dev`
Check `/`: the work section lists the two focus items from the baked content with their language, and no raw `work.priority.*` key appears anywhere. The server log shows `[cms] falling back:`, which is the intended behaviour and not an error to fix.

- [ ] **Step 5: Run the suite and commit**

Run: `pnpm test`
Expected: PASS.

```bash
torii save src/routes/+page.server.js src/routes/+page.svelte -m "feat(home): the void register — three glass panels and the focus projects"
```

---

### Task 9: `/notes`

**Files:**
- Modify: `src/routes/notes/+page.svelte` (whole file)

**Interfaces:**
- Consumes: `Signal` from Task 4, `NoteRow` from Task 5.
- Produces: nothing.

- [ ] **Step 1: Rewrite the page**

Replace `src/routes/notes/+page.svelte` with:

```svelte
<script>
	import NoteRow from '$lib/NoteRow.svelte';
	import Signal from '$lib/Signal.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>Notes — paski.dev</title>
	<meta
		name="description"
		content="Problems that were a real fight while building database and version-control engines, and what the fixes cost."
	/>
</svelte:head>

<section class="enter">
	<Signal label={s['section.notes']} />
	<ul class="entries">
		{#each data.notes as note (note.slug)}
			<NoteRow {note} strings={s} />
		{/each}
	</ul>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	/* No glass here. This is document: the hairlines in NoteRow do the work and
	   the reading density is the point. */
	.entries {
		margin-top: 0.6rem;
	}
</style>
```

- [ ] **Step 2: Verify the types**

Run: `pnpm check`
Expected: no new problems. `svelte-check` reports 124 errors and 2 warnings on this
repo before any of this work, almost all of them implicit-`any` and string-index
complaints in existing routes. The bar is that the count does not rise — a
`svelte:element` mistake or an unknown prop would surface as a new entry.

- [ ] **Step 3: Check it renders, and that the duplication is gone**

Run: `grep -c "note.figures" src/routes/+page.svelte src/routes/notes/+page.svelte`
Expected: `0` for both. The markup now lives only in `src/lib/NoteRow.svelte`.

- [ ] **Step 4: Run the suite and commit**

Run: `pnpm test`
Expected: PASS.

```bash
torii save src/routes/notes/+page.svelte -m "refactor(notes): render the list through NoteRow"
```

---

### Task 10: `/work`

The four-column grid and both breakpoints are kept, with one deliberate change: the last
column widens from `5rem` to `5.5rem`, because the priority cell now carries a 6px square
and a `0.4rem` gap on top of its word, and at `5rem` “active” would wrap. What else
changes is the heading, the row's runner rule, and how priority is stated.

**Files:**
- Modify: `src/routes/work/+page.svelte` (whole file)

**Interfaces:**
- Consumes: `Signal` from Task 4 with `tag="h3"` and `level="secondary"`, `.lit` from Task 2, `--rank-*` from Task 1.
- Produces: nothing.

- [ ] **Step 1: Rewrite the markup and the priority styling**

Replace `src/routes/work/+page.svelte` with:

```svelte
<script>
	import Signal from '$lib/Signal.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>Work — paski.dev</title>
	<meta name="description" content="Public projects: engines, platforms and the sites that carry them." />
</svelte:head>

<section class="enter">
	<Signal label={s['section.work']} />
	{#each data.workGroups as group (group.key)}
		<Signal label={s['work.' + group.key]} tag="h3" level="secondary" />
		<ul class="rows">
			{#each group.items as item (item.name)}
				<li class="lit">
					{#if item.host}
						<a class="link mono" href="https://{item.host}">{item.name}</a>
					{:else}
						<span class="mono">{item.name}</span>
					{/if}
					<p class="what">{item.line}</p>
					<p class="meta lang">{item.lang}</p>
					<p class="meta priority" data-priority={item.priority}>
						{s['work.priority.' + item.priority]}
					</p>
					{#if item.host}<p class="meta host">{item.host}</p>{/if}
				</li>
			{/each}
		</ul>
	{/each}
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.rows li {
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr) 4rem 5.5rem;
		gap: 0.15rem 1rem;
		align-items: baseline;
		padding: 0.9rem 0 0.9rem 1rem;
		border-bottom: 1px solid var(--rule);
	}

	.lang {
		text-align: right;
	}

	/* Attention, stated on the row. The list is already sorted by it, so this
	   only names what the order is already saying.
	   Priority is a state, not an action, so it never takes red: a stepped
	   square carries it, and the ink weight reinforces the step. */
	.priority {
		display: flex;
		gap: 0.4rem;
		align-items: center;
		grid-column: 4;
		justify-content: flex-end;
	}

	.priority::before {
		content: '';
		order: -1;
		flex: none;
		width: 6px;
		height: 6px;
		border: 1px solid currentColor;
	}

	.priority[data-priority='focus'] {
		color: var(--rank-focus);
	}

	.priority[data-priority='focus']::before {
		background: currentColor;
	}

	.priority[data-priority='active'] {
		color: var(--rank-active);
	}

	.priority[data-priority='active']::before {
		background: linear-gradient(to right, currentColor 50%, transparent 50%);
	}

	.priority[data-priority='side'] {
		color: var(--rank-side);
	}

	.host {
		grid-column: 2 / 5;
	}

	@media (max-width: 34rem) {
		.rows li {
			grid-template-columns: minmax(0, 1fr);
		}

		.lang,
		.priority {
			grid-column: auto;
			text-align: left;
			justify-content: flex-start;
		}

		.host {
			grid-column: auto;
		}
	}
</style>
```

- [ ] **Step 2: Verify the types**

Run: `pnpm check`
Expected: no new problems. `svelte-check` reports 124 errors and 2 warnings on this
repo before any of this work, almost all of them implicit-`any` and string-index
complaints in existing routes. The bar is that the count does not rise — a
`svelte:element` mistake or an unknown prop would surface as a new entry.

- [ ] **Step 3: Check all three priorities render, with the CMS down**

Run: `CMS_URL=http://127.0.0.1:1 pnpm dev`
Check `/work`: six rows, the squares read solid, solid, half, half, hollow, hollow down the list, and the words are `focus`, `active` and `side` — never `work.priority.undefined`.

- [ ] **Step 4: Run the suite and commit**

Run: `pnpm test`
Expected: PASS.

```bash
torii save src/routes/work/+page.svelte -m "feat(work): signage headings, a runner rule per row, and priority as a stepped square"
```

---

### Task 11: `/notes/[slug]` and `Prose`

**Files:**
- Modify: `src/routes/notes/[slug]/+page.svelte` (whole file)
- Modify: `src/lib/Prose.svelte:40-56` (the `h3` rule) and `:76-77` (the `pre` comment)

**Interfaces:**
- Consumes: `.pane`, `.figures`, `.link`.
- Produces: nothing. `src/lib/Prose.test.js` is untouched and must stay green, which is what proves the body structure survived.

- [ ] **Step 1: Restyle the note page**

Replace `src/routes/notes/[slug]/+page.svelte` with:

```svelte
<script>
	import Prose from '$lib/Prose.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
	const note = $derived(data.note);
</script>

<svelte:head>
	<title>{note.title} — paski.dev</title>
	<meta name="description" content={note.summary} />
</svelte:head>

<article class="enter">
	<p class="meta top">{note.tag}{#if note.readtime}{note.tag ? ' · ' : ''}{note.readtime} {s['notes.readtime']}{/if}</p>
	<h2>{note.title}</h2>
	{#if note.figures}<p class="figures">{note.figures}</p>{/if}

	<div class="body">
		<Prose blocks={data.blocks} />
	</div>

	{#if data.hidden}
		<!-- This one carries an action, so it gets glass and a red rule. -->
		<p class="hidden-note pane mono" role="note">
			{data.hidden}
			{data.hidden === 1 ? s['redacted.one'] : s['redacted.many']}
			{s['redacted.needs']}
			<span class="figures">{data.needs}</span>
			{#if !data.signedIn}· <a class="link" href="/login">{s['redacted.signin']}</a>{/if}
		</p>
	{/if}

	<p class="mono back"><a class="link" href="/notes">{s['notes.back']}</a></p>
</article>

<style>
	article {
		margin-top: 2.6rem;
		padding-top: 1.6rem;
		border-top: 1px solid var(--rule);
	}

	.top {
		margin-bottom: 0.6rem;
	}

	h2 {
		max-width: 34ch;
		font-family: var(--sans);
		font-size: 1.5rem;
		font-weight: 500;
		line-height: 1.28;
		letter-spacing: 0.01em;
	}

	.figures {
		margin-top: 0.7rem;
	}

	.body {
		max-width: 66ch;
		margin-top: 1.8rem;
	}

	.hidden-note {
		margin-top: 1.6rem;
		padding: 0.9rem 1rem;
		border-left: 2px solid var(--act-lit);
		color: var(--dim);
	}

	.back {
		margin-top: 2.4rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--rule);
	}
</style>
```

- [ ] **Step 2: Restyle the Prose heading and correct the `pre` comment**

In `src/lib/Prose.svelte`, replace the `h3` rule and the comment above it with:

```css
	/* A section head is a rule with a label on it, not a big word: the body of
	   a note is document, and the signage scale belongs to the furniture around
	   it. */
	h3 {
		margin-top: 2.2rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		font-family: var(--sans);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--dim);
	}
```

And replace the comment above `pre` with:

```css
	/* A rule down the side, not a panel. Glass is the interface and the hairline
	   is the document — inside a note the hairline wins, every time. */
```

- [ ] **Step 3: Run the existing Prose tests, which must still pass**

Run: `pnpm test src/lib/Prose.test.js`
Expected: PASS, six cases. These assert the rendered structure, so a broken heading or code block fails here.

- [ ] **Step 4: Verify the glass rule holds**

Run: `pnpm test src/lib/palette.test.js`
Expected: PASS, including `keeps glass off the body of a note`.

- [ ] **Step 5: Verify the types and commit**

Run: `pnpm check`
Expected: no new problems. `svelte-check` reports 124 errors and 2 warnings on this
repo before any of this work, almost all of them implicit-`any` and string-index
complaints in existing routes. The bar is that the count does not rise — a
`svelte:element` mistake or an unknown prop would surface as a new entry.

```bash
torii save src/routes/notes/\[slug\]/+page.svelte src/lib/Prose.svelte -m "feat(notes): a note at signage scale, with the redaction notice on glass"
```

---

### Task 12: `/about`, `/[ref]/verify` and the error page

Three small pages that share one pattern: a signal, some text, a link. The `/about` band grid and roles timeline are kept as they are; only the type and the tokens move.

**Files:**
- Modify: `src/routes/about/+page.svelte:63` and `:115-209` (the heading and the styles)
- Modify: `src/routes/[ref]/verify/+page.svelte` (whole file)
- Modify: `src/routes/+error.svelte` (whole file)

**Interfaces:**
- Consumes: `Signal` from Task 4.
- Produces: nothing.

- [ ] **Step 1: Swap `/about`'s heading for the signal**

In `src/routes/about/+page.svelte`, add the import at the top of the `<script>`:

```js
	import Signal from '$lib/Signal.svelte';
```

and replace the `<h2 class="section-head">` line with:

```svelte
	<Signal label={s['section.about']} />
```

- [ ] **Step 2: Move `/about`'s band label to Barlow**

In the same file's `<style>`, replace the `.label` rule with:

```css
	.label {
		font-family: var(--sans);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--dim);
	}
```

and replace the `.when` rule's `font-family: var(--mono)` line — keep the rest of that rule unchanged — so the years stay in mono:

```css
	.when {
		grid-row: 1 / 3;
		grid-column: 2;
		align-self: center;
		text-align: right;
		font-family: var(--mono);
		font-size: 0.8125rem;
		color: var(--dim);
	}
```

- [ ] **Step 3: Rewrite the verify page**

Replace `src/routes/[ref]/verify/+page.svelte` with:

```svelte
<script>
	import Signal from '$lib/Signal.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>Sign in — paski.dev</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="enter">
	<Signal label={s['login.title']} />
	<p class="what intro">{data.problem}</p>
	<p class="mono again"><a class="link" href="/login">{s['verify.again']}</a></p>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.intro {
		max-width: 54ch;
		margin-top: 1.1rem;
	}

	.again {
		margin-top: 1.1rem;
	}
</style>
```

- [ ] **Step 4: Rewrite the error page, with the status as signage**

Replace `src/routes/+error.svelte` with:

```svelte
<script>
	import { page } from '$app/state';

	const s = $derived(page.data.strings ?? {});
</script>

<svelte:head>
	<title>{page.status} — paski.dev</title>
</svelte:head>

<section class="enter">
	<!-- A number this large is what an urban notice panel does with one. -->
	<h2 class="status">{page.status}</h2>
	<p class="what intro">{page.error?.message ?? s['error.notHere']}</p>
	<p class="mono home"><a class="link" href="/">{s['error.home'] ?? 'Back to the front'}</a></p>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.status {
		font-family: var(--sans);
		font-size: 2.75rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		line-height: 1;
	}

	.intro {
		max-width: 54ch;
		margin-top: 1.4rem;
	}

	.home {
		margin-top: 1.1rem;
	}
</style>
```

- [ ] **Step 5: Verify the types**

Run: `pnpm check`
Expected: no new problems. `svelte-check` reports 124 errors and 2 warnings on this
repo before any of this work, almost all of them implicit-`any` and string-index
complaints in existing routes. The bar is that the count does not rise — a
`svelte:element` mistake or an unknown prop would surface as a new entry.

- [ ] **Step 6: Check the error page in a browser**

Run: `pnpm dev`
Visit `/this-does-not-exist`: the status reads as large signage, the message sits beneath it, and the link back turns red on hover.

- [ ] **Step 7: Run the suite and commit**

Run: `pnpm test`
Expected: PASS.

```bash
torii save src/routes/about/+page.svelte src/routes/\[ref\]/verify/+page.svelte src/routes/+error.svelte -m "feat(routes): signage headings on about, verify and the error page"
```

---

### Task 13: `/login`, the only filled action on the site

**Files:**
- Modify: `src/routes/login/+page.svelte` (whole file)

**Interfaces:**
- Consumes: `Signal` from Task 4, `.pane` from Task 2, `--act` and `--act-ink` from Task 1.
- Produces: nothing.

- [ ] **Step 1: Rewrite the page**

Replace `src/routes/login/+page.svelte` with:

```svelte
<script>
	import { enhance } from '$app/forms';
	import Signal from '$lib/Signal.svelte';
	import { t } from '$lib/strings.js';

	let { data, form } = $props();

	const s = $derived(data.strings);
	let pending = $state(false);
</script>

<svelte:head>
	<title>Sign in — paski.dev</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="enter">
	<Signal label={s['login.title']} />

	{#if data.customer}
		<p class="what intro">
			{s['login.signedInAs']} <span class="figures">{data.customer.email}</span>.
		</p>
		<form method="POST" action="/logout" class="out">
			<button class="button quiet" type="submit">{s['login.signout']}</button>
		</form>
	{:else if form?.sent}
		<p class="what intro">
			{t(s, 'login.sent', { email: form.email })}
		</p>
	{:else}
		<p class="what intro">
			{s['login.intro']}
		</p>

		<form
			class="pane"
			method="POST"
			use:enhance={() => {
				pending = true;
				return async ({ update }) => {
					await update();
					pending = false;
				};
			}}
		>
			<label class="mono" for="email">{s['login.email']}</label>
			<input
				id="email"
				name="email"
				type="email"
				autocomplete="email"
				required
				value={form?.email ?? ''}
			/>
			<button class="button" type="submit" disabled={pending}>
				{pending ? s['login.sending'] : s['login.submit']}
			</button>
		</form>

		{#if form?.problem}
			<p class="problem mono" role="alert">{form.problem}</p>
		{/if}
	{/if}
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.intro {
		max-width: 54ch;
		margin-top: 1.1rem;
	}

	form {
		display: grid;
		gap: 0.5rem;
		max-width: 24rem;
		margin-top: 1.6rem;
	}

	form.pane {
		padding: 1.2rem;
	}

	label {
		color: var(--dim);
	}

	/* The inner gloss is the Aero half: a 1px highlight along the top edge of
	   the well, which is what makes a field look recessed. */
	input {
		height: 2.4rem;
		padding: 0 0.6rem;
		background: var(--surface);
		border: 1px solid var(--rule-lit);
		border-radius: 6px;
		box-shadow: inset 0 1px 0 rgb(0 0 0 / 0.05);
		color: var(--fg);
		font-family: var(--mono);
		font-size: 0.8125rem;
	}

	input:focus {
		border-color: var(--act);
		outline: none;
	}

	/* The one filled action on the site. Measured: 5.24 in light, 5.32 in dark. */
	.button {
		justify-self: start;
		height: 2.4rem;
		padding: 0 1.1rem;
		background: var(--act);
		border: 1px solid var(--act);
		border-radius: 999px;
		box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25);
		color: var(--act-ink);
		font-family: var(--sans);
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.06em;
		cursor: pointer;
		transition:
			filter 120ms linear,
			opacity 120ms linear;
	}

	.button:hover:not(:disabled) {
		filter: brightness(1.08);
	}

	.button:disabled {
		opacity: 0.55;
		cursor: default;
	}

	/* Signing out is not the primary action on this page, so it stays an
	   outline and leaves the fill to the thing that matters. */
	.button.quiet {
		background: none;
		border-color: var(--rule-lit);
		box-shadow: none;
		color: var(--fg);
	}

	.button.quiet:hover:not(:disabled) {
		border-color: var(--act);
		color: var(--act);
		filter: none;
	}

	.out {
		margin-top: 1.1rem;
	}

	.problem {
		margin-top: 0.9rem;
		color: var(--fg);
	}
</style>
```

- [ ] **Step 2: Verify the types**

Run: `pnpm check`
Expected: no new problems. `svelte-check` reports 124 errors and 2 warnings on this
repo before any of this work, almost all of them implicit-`any` and string-index
complaints in existing routes. The bar is that the count does not rise — a
`svelte:element` mistake or an unknown prop would surface as a new entry.

- [ ] **Step 3: Check the form by hand**

Run: `pnpm dev`
Check `/login`: the form sits on glass, the field's border turns red on focus, the submit button is a filled red pill whose label stays legible in both themes, and the disabled state while sending reads as disabled rather than as a different button.

- [ ] **Step 4: Run the suite and commit**

Run: `pnpm test`
Expected: PASS.

```bash
torii save src/routes/login/+page.svelte -m "feat(login): the form on glass, and the one filled red action on the site"
```

---

### Task 14: Retire `.section-head`, fix `theme-color`, rewrite the README

The last route stopped using `.section-head` in Task 13, so now it can go. `src/app.html` still pins a colour from a palette two designs ago, and the README still describes a React and Three.js site that no longer exists.

**Files:**
- Modify: `src/app.css` (remove `.section-head`, redefine the remaining primitives)
- Modify: `src/app.html:7`
- Modify: `README.md` (whole file)
- Modify: `src/lib/palette.test.js` (add the retirement assertion)

**Interfaces:**
- Consumes: everything above.
- Produces: nothing.

- [ ] **Step 1: Write the failing test**

Append to the `material` describe block in `src/lib/palette.test.js`:

```js
	it('has retired section-head, which Signal replaced', () => {
		expect(css).not.toContain('.section-head');
	});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm test src/lib/palette.test.js`
Expected: FAIL — `.section-head` is still in `app.css`.

- [ ] **Step 3: Replace the shared-furniture section of `src/app.css`**

Replace everything from the `/* Shared furniture` comment to the end of the file with:

```css
/* ---------------------------------------------------------------------------
 * Shared furniture. These are used on every route, so they live here rather
 * than being copied into each page's scoped block. The signage heading that
 * used to be `.section-head` is now src/lib/Signal.svelte.
 * ------------------------------------------------------------------------ */

.mono {
	font-family: var(--mono);
	font-size: 0.8125rem;
}

.what {
	color: var(--dim);
}

.meta {
	color: var(--dim);
	font-family: var(--mono);
	font-size: 0.8125rem;
}

/* The line that makes an entry an entry: the claim, quantified. It is set in
   the body ink and not in the link colour, because a figure is the argument
   and was never something to click. */
.figures {
	color: var(--fg);
	font-family: var(--mono);
	font-size: 0.8125rem;
	font-weight: 500;
}

.link {
	color: var(--fg);
	border-bottom: 1px solid var(--rule-lit);
	transition:
		color 120ms linear,
		border-color 120ms linear;
}

.link:hover,
.link:focus-visible {
	color: var(--act);
	border-bottom-color: var(--act);
}
```

Then, in the reset section above, change the focus ring to the action colour:

```css
:focus-visible {
	outline: 1px solid var(--act);
	outline-offset: 2px;
}

::selection {
	background: var(--act);
	color: var(--act-ink);
}
```

- [ ] **Step 4: Confirm no route still asks for the retired class**

Run: `grep -rn "section-head\|data-priority" src/routes src/lib --include=*.svelte`
Expected: only `src/routes/work/+page.svelte` matches, and only on `data-priority`. Any `section-head` hit is a route Task 12 or 13 missed.

- [ ] **Step 5: Give `theme-color` one tag per mode**

In `src/app.html`, replace the single `theme-color` line with:

```html
		<meta name="theme-color" media="(prefers-color-scheme: light)" content="#f3f4f1" />
		<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#121314" />
```

- [ ] **Step 6: Rewrite the README to describe the site that exists**

Replace `README.md` with:

```markdown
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

## Content Security Policy

The policy lives in `svelte.config.js` rather than in the edge config, so
SvelteKit can hash its own inline bootstrap into it. Served from Caddy without
that hash the browser refuses the script and the app never hydrates — which is
invisible on a server-rendered site until you try to use anything interactive.

## Docker

There is no compose file; the Dockerfile is a two-stage Node 22 build that serves on
port 3001.

```bash
docker build -t paskidev-website .
docker run -p 3001:3001 paskidev-website
```

## License

[Apache 2.0](LICENSE) — see file.

## Author

**Pasqual Peñalver Collado** ([PaskiDev](https://paski.dev)) —
[GitHub](https://github.com/PaskiDev) · [GitLab](https://gitlab.com/PaskiDev) ·
[LinkedIn](https://www.linkedin.com/in/pasqual-penalver/)
```

- [ ] **Step 7: Run the test to verify it passes**

Run: `pnpm test src/lib/palette.test.js`
Expected: PASS, including the retirement assertion.

- [ ] **Step 8: Commit**

```bash
torii save src/app.css src/app.html README.md src/lib/palette.test.js -m "chore: retire section-head, give theme-color one tag per mode, rewrite the README"
```

---

### Task 15: The verification pass

Nothing in this plan is done until this task is. Every check here is from the spec's own verification list.

**Files:** none modified unless a check fails.

- [ ] **Step 1: The whole suite**

Run: `pnpm test`
Expected: PASS. `Prose.test.js` 6, `redact.test.js`, `rich.test.js`, `palette.test.js`, `Signal.test.js` 4, `NoteRow.test.js` 8, `content.test.js` 5. Paste the output into the task notes; do not summarise it.

- [ ] **Step 2: Types**

Run: `pnpm check`
Expected: 124 errors and 2 warnings or fewer — the count this repo carried before the
work started. Task 7 should in fact remove two or three of them, because the
`priority does not exist` errors in `src/routes/work/+page.svelte` are caused by
`BAKED_WORK` lacking that field. A higher count is a regression and fails this step.

- [ ] **Step 3: The build**

Run: `pnpm build`
Expected: completes. No unresolved font import, no CSP complaint.

- [ ] **Step 4: Reduced motion**

In the browser's rendering panel, force `prefers-reduced-motion: reduce`, then reload `/notes`. Expected: the runner rule does not grow — it appears and disappears — sections do not rise on entry, and hovering a row still turns its title red.

- [ ] **Step 5: No `backdrop-filter`**

In the browser, disable `backdrop-filter` support, or test in a browser without it, and load `/` and `/login`. Expected: the panels and the form render on an opaque `--surface`, fully legible. A nearly invisible translucent box is a failure of the `@supports` block.

- [ ] **Step 6: The three breakpoints**

Load `/`, `/notes`, `/work`, `/about` and `/login` at 320px, at 34rem and at 40rem. Expected: no horizontal scroll, the sticky bar wraps rather than overflowing, `/work`'s grid collapses to one column under 34rem, and `/about`'s bands collapse under 40rem.

- [ ] **Step 7: Both themes, all three states**

Cycle the theme toggle through system, light and dark on `/`, `/notes/[slug]` and `/login`. Expected: no flash of the wrong theme on reload, the dot's fill matches the live state, and nothing is unreadable in either mode.

- [ ] **Step 8: No JavaScript**

Disable JavaScript and load `/` and `/notes`. Expected: the site renders and reads; the theme toggle simply does not appear, which is its behaviour today.

- [ ] **Step 9: The CMS unreachable**

Run: `CMS_URL=http://127.0.0.1:1 pnpm build && CMS_URL=http://127.0.0.1:1 pnpm start`
Load `/` and `/work`. Expected: the baked content renders in full, with real priority words and squares, and no raw `work.priority.*` or other string key anywhere on the page.

- [ ] **Step 10: Commit any fix the pass turned up, then report**

```bash
torii save -am "fix(theme): <what the verification pass found>"
```

If nothing needed fixing, commit nothing and say so. Report every command's actual output; a check that was not run is not a check that passed.
