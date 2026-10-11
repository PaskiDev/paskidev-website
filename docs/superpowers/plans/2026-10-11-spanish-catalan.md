# paski.dev in Spanish and Catalan — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve every content page of paski.dev in English (unprefixed), Spanish (`/es`) and Catalan (`/ca`), with translations held in the svitrio CMS.

**Architecture:** An optional `[[lang=locale]]` route segment wraps the content routes. `cms.js` keeps today's English path and, for `es`/`ca`, overlays per-node translations fetched from the Delivery API's by-path endpoint. Translated copy is written to the CMS by a small Admin API script from JSON drafts.

**Tech Stack:** SvelteKit 2 (adapter-node), Svelte 5 runes, vitest, svitrio CMS (tenant `paskidev`, project `web`), pnpm, torii for VCS.

**Spec:** `docs/superpowers/specs/2026-10-11-spanish-catalan-design.md` — read it first.

## Global Constraints

- VCS is **torii**, never git (`torii save -am "…"`). Commit messages in English. No `Co-Authored-By` trailer and no Claude/Anthropic author.
- Package manager is **pnpm**, never npm.
- Spanish = peninsular Castilian (Spain), never Latin American. Catalan = standard Catalan.
- Dates stay ISO `YYYY-MM-DD`. Never month-first, never `toLocaleString()` without an explicit locale.
- English URLs do not change. `/en/...` is a 404. Prefixes are only `es` and `ca`.
- `login`, `logout` and `[ref]/verify` stay outside the locale prefix.
- Numbers, code spans, product names, commands and note slugs are never translated.
- CMS writes: Admin API at `http://172.20.0.1:8100`, header `Authorization: Bearer $SVITRIO_PASKIDEV_API_OPERATOR` from `~/repo/secrets/svitrio/api-paskidev.env`. Never print the token.
- After any CMS translation write, verify with a `curl` of the **public** Delivery API with `?locale=`. Never trust the write response alone.
- Docker image tags are never reused. Current production: `paskidev:0.12.0` (rollback target).

## Review Focus

1. **A Spanish page for a note that has no Spanish translation.** Expect: it renders in English, the article carries `lang="en"`, and the page still has the Spanish chrome. Pinned in Task 2 (`localizeNode` with `translated: false`).
2. **The CMS answers the listing but one by-path call times out.** Expect: that one node falls back to English and the page renders. Pinned in Task 2 (`localizeNode` with `loc === null`).
3. **`/es/verify` or `/ca/verify` (a project ref that looks like a locale).** Expect: it reaches `[ref]/verify` and is never claimed by the locale segment. Pinned in Task 1 (`splitPath` only claims a segment followed by `/` or the end, and Task 3's route check).
4. **`/es` alone and `/es/` root.** Expect: the Spanish front page; `href('/', 'es')` is `/es`, not `/es/`. Pinned in Task 1.
5. **The `ui` chrome translated with collapsed paths (`items[].value`).** Expect: it never happens; the push script only writes indexed paths, and the verify step reads the public API. Pinned in Task 6 (`indexedStrings` test).

---

## File Structure

| File | Responsibility |
|---|---|
| `src/lib/locale.js` (new) | Pure locale helpers: `LOCALES`, `isPrefixed`, `splitPath`, `href`, `alternates`, `OG_LOCALE`. No SvelteKit imports. |
| `src/params/locale.js` (new) | Route matcher: `es` or `ca`. |
| `src/lib/server/localize.js` (new) | Pure: `pathOf(node, byId)`, `needsLocalizing(node)`, `localizeNode(node, loc, locale)`. No `$env`. |
| `src/lib/server/cms.js` (modify) | `content(fetcher, locale)` with a per-locale cache; `noteBySlug(slug, fetcher, locale)`. `shape()` carries `lang`. |
| `src/hooks.server.js` (modify) | Sets `event.locals.locale`; fills `%lang%`. |
| `src/app.html` (modify) | `<html lang="%lang%">`. |
| `src/routes/[[lang=locale]]/…` (moved) | `+page.*`, `about/`, `work/`, `notes/`, `notes/[slug]/`. |
| `src/lib/LangSwitch.svelte` (new) | `EN · ES · CA` links. |
| `src/lib/strings.js` (modify) | `head.*` and `lang.*` keys. |
| `scripts/i18n/push.mjs` (new) | Writes one locale's drafts to the CMS and verifies them. |
| `scripts/i18n/indexed.js` (new) | Pure: `indexedStrings(items, translated)`. |
| `.superpowers/i18n/<locale>/*.json` | Translation drafts (scaffolding, ignored by torii). The CMS is the source of truth after the push. |

---

### Task 1: Locale helpers and route matcher

**Files:**
- Create: `src/lib/locale.js`, `src/params/locale.js`
- Test: `src/lib/locale.test.js`

**Interfaces:**
- Produces: `LOCALES: ['en','es','ca']`; `isPrefixed(v: string): boolean`; `splitPath(pathname: string): { locale: 'en'|'es'|'ca', rest: string }`; `href(path: string, locale: string): string`; `alternates(rest: string, origin: string): {hreflang: string, href: string}[]`; `OG_LOCALE: Record<locale, string>`.

- [ ] **Step 1: Write the failing test** — `src/lib/locale.test.js`

```js
import { describe, expect, test } from 'vitest';
import { alternates, href, isPrefixed, OG_LOCALE, splitPath } from './locale.js';

describe('locale', () => {
	test('only es and ca are prefixes', () => {
		expect(isPrefixed('es')).toBe(true);
		expect(isPrefixed('ca')).toBe(true);
		expect(isPrefixed('en')).toBe(false);
		expect(isPrefixed('esp')).toBe(false);
	});

	test('splitPath reads a leading locale segment and nothing else', () => {
		expect(splitPath('/')).toEqual({ locale: 'en', rest: '/' });
		expect(splitPath('/notes/x')).toEqual({ locale: 'en', rest: '/notes/x' });
		expect(splitPath('/es')).toEqual({ locale: 'es', rest: '/' });
		expect(splitPath('/es/')).toEqual({ locale: 'es', rest: '/' });
		expect(splitPath('/ca/notes/x')).toEqual({ locale: 'ca', rest: '/notes/x' });
		expect(splitPath('/escape')).toEqual({ locale: 'en', rest: '/escape' });
		expect(splitPath('/en/notes')).toEqual({ locale: 'en', rest: '/en/notes' });
	});

	test('href never adds a prefix for English or a trailing slash for the root', () => {
		expect(href('/', 'en')).toBe('/');
		expect(href('/notes', 'en')).toBe('/notes');
		expect(href('/', 'es')).toBe('/es');
		expect(href('/notes/x', 'ca')).toBe('/ca/notes/x');
	});

	test('alternates lists the three languages and x-default', () => {
		expect(alternates('/work', 'https://paski.dev')).toEqual([
			{ hreflang: 'en', href: 'https://paski.dev/work' },
			{ hreflang: 'es', href: 'https://paski.dev/es/work' },
			{ hreflang: 'ca', href: 'https://paski.dev/ca/work' },
			{ hreflang: 'x-default', href: 'https://paski.dev/work' }
		]);
	});

	test('og locales', () => {
		expect(OG_LOCALE).toEqual({ en: 'en_GB', es: 'es_ES', ca: 'ca_ES' });
	});
});
```

- [ ] **Step 2: Run it and see it fail**

Run: `pnpm vitest run src/lib/locale.test.js`
Expected: FAIL, cannot resolve `./locale.js`.

- [ ] **Step 3: Implement** — `src/lib/locale.js`

```js
// The site's languages. English is the canonical one and carries no prefix,
// so no URL that existed before translations changed when they arrived.
export const LOCALES = ['en', 'es', 'ca'];
const PREFIXED = ['es', 'ca'];

export const OG_LOCALE = { en: 'en_GB', es: 'es_ES', ca: 'ca_ES' };

export const isPrefixed = (value) => PREFIXED.includes(value);

// A locale is only a whole first segment: `/escape` is not Spanish.
export const splitPath = (pathname) => {
	const match = pathname.match(/^\/(es|ca)(?=\/|$)/);
	if (!match) return { locale: 'en', rest: pathname };
	return { locale: match[1], rest: pathname.slice(3) || '/' };
};

export const href = (path, locale) => {
	if (locale === 'en') return path;
	return path === '/' ? `/${locale}` : `/${locale}${path}`;
};

export const alternates = (rest, origin) => [
	...LOCALES.map((locale) => ({ hreflang: locale, href: origin + href(rest, locale) })),
	{ hreflang: 'x-default', href: origin + rest }
];
```

`src/params/locale.js`:

```js
import { isPrefixed } from '$lib/locale.js';

export const match = (param) => isPrefixed(param);
```

- [ ] **Step 4: Run the tests**

Run: `pnpm vitest run src/lib/locale.test.js`
Expected: PASS, 5 tests.

- [ ] **Step 5: Commit**

`torii save -am "feat(i18n): locale helpers and the es/ca route matcher"`

---

### Task 2: Per-node localization (pure)

**Files:**
- Create: `src/lib/server/localize.js`
- Test: `src/lib/server/localize.test.js`

**Interfaces:**
- Consumes: CMS listing nodes `{id, parent_id, slug, title, status, kind, blocks, meta}` and by-path responses `{title, blocks, seo:{description}, translated}`.
- Produces: `pathOf(node, byId: Map<string,node>): string`; `needsLocalizing(node): boolean`; `localizeNode(node, loc | null, locale): node` — returns a copy with `lang` set.

- [ ] **Step 1: Write the failing test** — `src/lib/server/localize.test.js`

```js
import { describe, expect, test } from 'vitest';
import { localizeNode, needsLocalizing, pathOf } from './localize.js';

const devlog = { id: 'd', parent_id: null, slug: 'devlog' };
const note = {
	id: 'n',
	parent_id: 'd',
	slug: 'four-projects',
	title: 'Four projects',
	status: 'published',
	kind: 'entry',
	blocks: [{ id: 'b', type: 'rich_text', data: { doc: { type: 'doc', content: [] } } }],
	meta: { family: 'note', excerpt: 'English excerpt', date: '2026-10-11' }
};

describe('pathOf', () => {
	test('joins the slugs from the root', () => {
		const byId = new Map([['d', devlog], ['n', note]]);
		expect(pathOf(note, byId)).toBe('devlog/four-projects');
		expect(pathOf(devlog, byId)).toBe('devlog');
	});
});

describe('needsLocalizing', () => {
	test('published notes, work, about and the ui page', () => {
		expect(needsLocalizing(note)).toBe(true);
		expect(needsLocalizing({ ...note, meta: { family: 'work' } })).toBe(true);
		expect(needsLocalizing({ ...note, meta: { family: 'about' } })).toBe(true);
		expect(needsLocalizing({ slug: 'ui', status: 'published', meta: {} })).toBe(true);
		expect(needsLocalizing({ ...note, status: 'draft' })).toBe(false);
		expect(needsLocalizing({ slug: 'devlog', status: 'published', meta: {} })).toBe(false);
	});
});

describe('localizeNode', () => {
	const loc = {
		translated: true,
		title: 'Cuatro proyectos',
		seo: { description: 'Resumen en castellano' },
		blocks: [{ id: 'b', type: 'rich_text', data: { doc: { type: 'doc', content: [{ type: 'paragraph' }] } } }]
	};

	test('a translated node takes title, excerpt and blocks, keeps the rest of meta', () => {
		const out = localizeNode(note, loc, 'es');
		expect(out.title).toBe('Cuatro proyectos');
		expect(out.meta.excerpt).toBe('Resumen en castellano');
		expect(out.meta.date).toBe('2026-10-11');
		expect(out.blocks).toBe(loc.blocks);
		expect(out.lang).toBe('es');
	});

	test('an untranslated node stays English and says so', () => {
		const out = localizeNode(note, { ...loc, translated: false }, 'es');
		expect(out.title).toBe('Four projects');
		expect(out.meta.excerpt).toBe('English excerpt');
		expect(out.lang).toBe('en');
	});

	test('a failed or timed-out call stays English', () => {
		const out = localizeNode(note, null, 'ca');
		expect(out.title).toBe('Four projects');
		expect(out.lang).toBe('en');
	});

	test('a translation without a description keeps the English excerpt', () => {
		const out = localizeNode(note, { ...loc, seo: {} }, 'es');
		expect(out.meta.excerpt).toBe('English excerpt');
	});

	test('English input is returned as English', () => {
		expect(localizeNode(note, null, 'en').lang).toBe('en');
	});

	test('does not mutate the cached listing node', () => {
		localizeNode(note, loc, 'es');
		expect(note.title).toBe('Four projects');
		expect(note.meta.excerpt).toBe('English excerpt');
	});
});
```

- [ ] **Step 2: Run it and see it fail**

Run: `pnpm vitest run src/lib/server/localize.test.js`
Expected: FAIL, cannot resolve `./localize.js`.

- [ ] **Step 3: Implement** — `src/lib/server/localize.js`

```js
// Translations reach the site one node at a time. The Delivery API's listing
// ignores `?locale=`; only its by-path endpoint merges a locale's overrides,
// and it returns blocks, title and SEO but never `meta`. So the listing keeps
// supplying the structural meta (date, order, priority, family) and each node's
// translated words are laid over it here.
//
// Where the words live per locale: the body in the block overrides, the title
// in the locale's meta title, and the excerpt (a note's summary, a work entry's
// one-liner) in the locale's meta `seo.description`.

const FAMILIES = ['note', 'work', 'about'];

export const pathOf = (node, byId) => {
	const parts = [];
	for (let at = node; at; at = at.parent_id ? byId.get(at.parent_id) : null) parts.unshift(at.slug);
	return parts.join('/');
};

export const needsLocalizing = (node) =>
	node.status === 'published' && (node.slug === 'ui' || FAMILIES.includes(node.meta?.family));

export const localizeNode = (node, loc, locale) => {
	if (locale === 'en' || !loc?.translated) return { ...node, lang: 'en' };
	return {
		...node,
		title: loc.title || node.title,
		blocks: loc.blocks ?? node.blocks,
		meta: { ...node.meta, excerpt: loc.seo?.description || node.meta?.excerpt },
		lang: locale
	};
};
```

Note: notes imported from the old site have no `meta.family` and are recognised by `meta.source_path` in `cms.js` `familyOf`. Extend `needsLocalizing` to use the same rule. Move `familyOf` out of `cms.js` into `localize.js`, export it, and import it back in `cms.js`:

```js
export const familyOf = (node) => {
	const declared = node.meta?.family;
	if (declared === 'note' || declared === 'work' || declared === 'about') return declared;
	const from = node.meta?.source_path ?? '';
	if (from.includes('devlog.entries')) return 'note';
	if (from.includes('projects.items')) return 'work';
	if (from.includes('about.body')) return 'about';
	return null;
};

export const needsLocalizing = (node) =>
	node.status === 'published' && (node.slug === 'ui' || familyOf(node) !== null);
```

Add to the test:

```js
	test('old imported nodes are recognised by source_path', () => {
		expect(needsLocalizing({ status: 'published', slug: 'x', meta: { source_path: 'devlog.entries.3' } })).toBe(true);
	});
```

- [ ] **Step 4: Run the tests**

Run: `pnpm vitest run src/lib/server/localize.test.js && pnpm test`
Expected: PASS, and the existing suite (31 tests before this plan) still passes.

- [ ] **Step 5: Commit**

`torii save -am "feat(i18n): lay a locale's translated words over a listing node"`

---

### Task 3: Locale-aware content and routes

**Files:**
- Modify: `src/lib/server/cms.js`, `src/hooks.server.js`, `src/app.html`, `src/routes/+layout.server.js`, `src/routes/+layout.svelte`, `src/lib/NoteRow.svelte`, `src/lib/strings.js`
- Move: `src/routes/+page.server.js`, `src/routes/+page.svelte`, `src/routes/about/`, `src/routes/work/`, `src/routes/notes/` → `src/routes/[[lang=locale]]/`
- Modify after the move: every moved `+page.server.js` and `+page.svelte`, plus `src/routes/+error.svelte`

**Interfaces:**
- Consumes: Task 1 `splitPath`, `href`; Task 2 `familyOf`, `pathOf`, `needsLocalizing`, `localizeNode`.
- Produces: `content(fetcher, locale = 'en')`; `noteBySlug(slug, fetcher, locale = 'en')`; layout data `{ customer, strings, locale, rest }`; every note, work item and `about` carries `lang`.

- [ ] **Step 1: `cms.js` — per-locale cache and by-path overlay.** Replace the single `cache` with a map and add the overlay. Keep the existing `shape()`, but read `node.lang` through.

```js
import { familyOf, localizeNode, needsLocalizing, pathOf } from './localize.js';

const caches = new Map(); // locale -> { at, value }

const localized = async (fetcher, nodes, locale) => {
	if (locale === 'en') return nodes.map((node) => localizeNode(node, null, 'en'));
	const byId = new Map(nodes.map((node) => [node.id, node]));
	return Promise.all(
		nodes.map(async (node) => {
			if (!needsLocalizing(node)) return node;
			try {
				const url = `${base()}/api/p/${project()}/nodes/by-path/${pathOf(node, byId)}?locale=${locale}`;
				const response = await fetcher(url, { signal: AbortSignal.timeout(TIMEOUT) });
				if (!response.ok) return localizeNode(node, null, locale);
				const body = await response.json();
				return localizeNode(node, body.data ?? body, locale);
			} catch {
				return localizeNode(node, null, locale);
			}
		})
	);
};
```

In `content()`:

```js
export const content = async (fetcher = fetch, locale = 'en') => {
	const now = Date.now();
	const held = caches.get(locale);
	if (held && now - held.at < TTL) return held.value;

	try {
		const response = await fetcher(`${base()}/api/p/${project()}/nodes`, {
			signal: AbortSignal.timeout(TIMEOUT)
		});
		if (!response.ok) throw new Error(`cms ${response.status}`);

		const nodes = await localized(fetcher, (await response.json()).data ?? [], locale);
		const value = shape(nodes);
		caches.set(locale, { at: now, value });
		return value;
	} catch (error) {
		console.error('[cms] falling back:', error);
		return held?.value ?? baked();
	}
};

export const noteBySlug = async (slug, fetcher, locale = 'en') =>
	(await content(fetcher, locale)).notes.find((note) => note.slug === slug) ?? null;
```

In `shape()`: add `lang: node.lang ?? 'en'` to the mapped note and work objects, and `lang: about.lang ?? 'en'` to `about`. Delete the local `familyOf` and use the imported one. Baked notes and work get `lang: 'en'` in `baked()` and in the `notes.length ? … : withReadtime(BAKED_NOTES)` fallbacks (`.map((x) => ({ ...x, lang: 'en' }))`).

- [ ] **Step 2: `hooks.server.js` and `app.html`.** At the top of `handle`:

```js
import { splitPath } from '$lib/locale.js';
// …
	event.locals.locale = splitPath(event.url.pathname).locale;
	const render = () =>
		resolve(event, {
			transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.locale)
		});
```

Replace **every** `return resolve(event)` in `handle` with `return render()` (there are two). In `src/app.html` change `<html lang="en">` to `<html lang="%lang%">`.

- [ ] **Step 3: Move the content routes.**

```bash
cd ~/repo/paskidev-website
mkdir -p 'src/routes/[[lang=locale]]'
mv src/routes/+page.server.js src/routes/+page.svelte 'src/routes/[[lang=locale]]/'
mv src/routes/about src/routes/work src/routes/notes 'src/routes/[[lang=locale]]/'
```

Root keeps `+layout.*`, `+error.svelte`, `login/`, `logout/`, `[ref]/`.

- [ ] **Step 4: Loads pass the locale.** `src/routes/+layout.server.js`:

```js
import { content } from '$lib/server/cms.js';
import { splitPath } from '$lib/locale.js';

export const load = async ({ locals, fetch, url }) => {
	const { strings } = await content(fetch, locals.locale);
	return { customer: locals.customer, strings, locale: locals.locale, rest: splitPath(url.pathname).rest };
};
```

In each moved `+page.server.js`, take `locals` and call `content(fetch, locals.locale)` (or `noteBySlug(params.slug, fetch, locals.locale)` in `notes/[slug]`).

- [ ] **Step 5: Links stay in the reader's language.** Import `href` from `$lib/locale.js` and wrap every internal content link with `href(path, data.locale)`:
  - `+layout.svelte`: the `NAV` items for `/notes`, `/work`, `/about` and the `back` link to `/`, plus the footer links at lines 56-57. **`/login` stays a plain `/login`.**
  - `[[lang=locale]]/+page.svelte`: `/notes` and `/work`.
  - `[[lang=locale]]/notes/[slug]/+page.svelte`: `/notes` (back link). `/login` stays plain.
  - `NoteRow.svelte`: give it a `locale` prop (default `'en'`) and link `href('/notes/' + note.slug, locale)`. Pass `locale={data.locale}` wherever `NoteRow` is used.
  - `+error.svelte`: `href('/', page.data.locale ?? 'en')`.
  - The `atHome` check in `+layout.svelte` becomes `data.rest === '/'`.

- [ ] **Step 6: Mark untranslated nodes.** Add `lang={note.lang}` to the note page's `<article>` (or the element that wraps the title and body) and to `NoteRow`'s root element; `lang={item.lang}` to each work row on `/` and `/work`; `lang={data.about.lang}` to the about body wrapper. Same-language attributes are harmless.

- [ ] **Step 7: Page titles move into strings.** In `src/lib/strings.js` `DEFAULTS`, add one `head.<page>.title` key (and `head.<page>.description` where a page has a meta description) for `/`, `/notes`, `/work`, `/about` and the error page, copying today's literal text **verbatim** from each `<svelte:head>`. For example `'head.notes.title': 'Notes — paski.dev'`. The error page takes `'head.error.title': '{status} — paski.dev'` and replaces `{status}`. Then make each `<svelte:head>` read `s['head.…']`. The `login` and `verify` heads stay literal; they are outside the locale prefix.

- [ ] **Step 8: Check and test.**

Run: `pnpm check && pnpm test`
Expected: no new `svelte-check` errors compared with before the task (record the baseline count first with `pnpm check | tail -3`), and all tests pass.

- [ ] **Step 9: Smoke-test locally.**

Run: `pnpm build && CMS_URL=http://172.20.0.1:8100 PORT=3999 ORIGIN=http://localhost:3999 node build/index.js &`, then:

```bash
for p in / /notes /work /about /es /es/notes /ca/work /es/notes/four-projects-one-autumn /en/notes /escape /login; do
  printf '%s %s %s\n' "$p" "$(curl -s -o /tmp/p.html -w '%{http_code}' http://localhost:3999$p)" "$(grep -o '<html lang="[a-z]*"' /tmp/p.html)"
done
kill %1
```

Expected: 200 with `lang="en"` for the English routes and `/login`; 200 with `lang="es"`/`"ca"` for the prefixed ones; **404** for `/en/notes` and `/escape`. The Spanish note page shows `Cuatro proyectos, un otoño` (the one translation already in the CMS).

- [ ] **Step 10: Commit**

`torii save -am "feat(i18n): serve the content routes under /es and /ca from the CMS"`

---

### Task 4: Language switch and SEO tags

**Files:**
- Create: `src/lib/LangSwitch.svelte`
- Modify: `src/routes/+layout.svelte`, `src/lib/strings.js`

**Interfaces:**
- Consumes: Task 1 `LOCALES`, `href`, `alternates`, `OG_LOCALE`; layout data `locale`, `rest`.

- [ ] **Step 1: Strings.** Add to `DEFAULTS`: `'lang.label': 'Language'`, `'lang.en': 'EN'`, `'lang.es': 'ES'`, `'lang.ca': 'CA'`.

- [ ] **Step 2: Component** — `src/lib/LangSwitch.svelte`

```svelte
<script>
	import { LOCALES, href } from '$lib/locale.js';

	let { locale, rest, strings } = $props();
</script>

<nav class="langs mono" aria-label={strings['lang.label']}>
	{#each LOCALES as code, i (code)}
		{#if i > 0}<span aria-hidden="true">·</span>{/if}
		<a
			href={href(rest, code)}
			hreflang={code}
			lang={code}
			aria-current={code === locale ? 'true' : undefined}>{strings[`lang.${code}`]}</a
		>
	{/each}
</nav>

<style>
	.langs {
		display: inline-flex;
		gap: 0.4em;
	}
	[aria-current='true'] {
		text-decoration: underline;
	}
</style>
```

Place `<LangSwitch locale={data.locale} rest={data.rest} strings={s} />` next to `<ThemeToggle …/>` in `+layout.svelte`. On `/login` and `/{ref}/verify`, `rest` is that path, so the switch would link to `/es/login`, a 404. Render the switch only when `!page.url.pathname.startsWith('/login') && !page.url.pathname.endsWith('/verify')`.

- [ ] **Step 3: Head tags in the layout.**

```svelte
<svelte:head>
	{#each alternates(data.rest, page.url.origin) as alt (alt.hreflang)}
		<link rel="alternate" hreflang={alt.hreflang} href={alt.href} />
	{/each}
	<link rel="canonical" href={page.url.origin + href(data.rest, data.locale)} />
	<meta property="og:locale" content={OG_LOCALE[data.locale]} />
</svelte:head>
```

Wrap it in the same login/verify condition as the switch. `page.url.origin` is `https://paski.dev` in production because `ORIGIN` is set.

- [ ] **Step 4: Check, test, smoke.**

Run: `pnpm check && pnpm test`, then rebuild and run the Task 3 Step 9 server and:

```bash
curl -s http://localhost:3999/es/work | grep -o '<link rel="alternate"[^>]*>\|<link rel="canonical"[^>]*>\|og:locale" content="[a-z_A-Z]*"'
```

Expected: four alternates (en, es, ca, x-default), canonical `…/es/work`, `es_ES`.

- [ ] **Step 5: Commit**

`torii save -am "feat(i18n): language switch, hreflang, canonical and og:locale"`

---

### Task 5: Chrome keys in the CMS

The `ui` page's `mkt_ui` block only translates keys that exist in it. Keys that live only in `DEFAULTS` (including the new `head.*` and `lang.*`) must be appended in English first.

**Files:**
- Create: `scripts/i18n/sync-ui-keys.mjs`

- [ ] **Step 1: Write the script.**

```js
// Appends every DEFAULTS key the CMS `ui` block does not carry yet, in English,
// at the END of the items list. Appending matters: translations are keyed by
// position (items[N].value), so inserting would shift every existing one.
import { readFileSync } from 'node:fs';
import { DEFAULTS } from '../../src/lib/strings.js';

const env = Object.fromEntries(
	readFileSync(`${process.env.HOME}/repo/secrets/svitrio/api-paskidev.env`, 'utf8')
		.split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)])
);
const API = 'http://172.20.0.1:8100/admin/p/web/nodes';
const H = { Authorization: `Bearer ${env.SVITRIO_PASKIDEV_API_OPERATOR}`, 'Content-Type': 'application/json' };
const UI_ID = '01KYA52GCEJNZ66GH7YCAWWSWH';

const node = (await (await fetch(`${API}/${UI_ID}`, { headers: H })).json()).data;
const block = node.blocks.find((b) => b.type === 'mkt_ui');
const items = block.data.items ?? [];
const have = new Set(items.map((i) => i.key));
const missing = Object.entries(DEFAULTS).filter(([k]) => !have.has(k)).map(([key, value]) => ({ key, value }));
if (!missing.length) { console.log('ui: nothing to add'); process.exit(0); }

block.data.items = [...items, ...missing];
const res = await fetch(`${API}/${UI_ID}`, { method: 'PATCH', headers: H, body: JSON.stringify({ blocks: node.blocks }) });
if (!res.ok) throw new Error(`patch ui: ${res.status} ${await res.text()}`);
console.log(`ui: appended ${missing.length} key(s):`, missing.map((m) => m.key).join(', '));
```

If `strings.js` cannot be imported by plain node (it is plain ESM with an `export const`; it should work), run it with `node --experimental-default-type=module`.

- [ ] **Step 2: Run it and verify on the public API.**

Run: `node scripts/i18n/sync-ui-keys.mjs`, then:

```bash
curl -s http://172.20.0.1:8100/api/p/web/nodes/by-path/ui | python3 -c "import sys,json;d=json.load(sys.stdin);d=d.get('data',d);print(len([b for b in d['blocks'] if b['type']=='mkt_ui'][0]['data']['items']))"
```

Expected: the item count went up by the number reported; a second run prints `ui: nothing to add`.

- [ ] **Step 3: Commit**

`torii save -am "chore(i18n): append the chrome keys the CMS ui block was missing"`

---

### Task 6: The push script

**Files:**
- Create: `scripts/i18n/indexed.js`, `scripts/i18n/push.mjs`
- Test: `scripts/i18n/indexed.test.js`

**Draft format** — one JSON file per node in `.superpowers/i18n/<locale>/<slug>.json`:

```json
{
  "node_id": "01M4NCNN97JJYXGPF9VR290W1D",
  "path": "devlog/four-projects-one-autumn",
  "title": "Cuatro proyectos, un otoño",
  "description": "…excerpt for a note, one-liner for a work entry; omit for about…",
  "blocks": { "<blockId>": { "doc": { "type": "doc", "content": [] } } },
  "strings": { "nav.notes": "notas" }
}
```

`strings` is only used for the `ui` page; `blocks` for everything else.

- [ ] **Step 1: Failing test** — `scripts/i18n/indexed.test.js`

```js
import { expect, test } from 'vitest';
import { indexedStrings } from './indexed.js';

test('maps key->text to positional paths, every item, never collapsed', () => {
	const items = [{ key: 'a', value: 'A' }, { key: 'b', value: 'B' }, { key: 'c', value: 'C' }];
	expect(indexedStrings(items, { c: 'ce', a: 'a!' })).toEqual({
		'items[0].value': 'a!',
		'items[2].value': 'ce'
	});
});

test('a translated key the block does not carry is an error, not a silent drop', () => {
	expect(() => indexedStrings([{ key: 'a', value: 'A' }], { zz: 'x' })).toThrow(/zz/);
});
```

- [ ] **Step 2:** Run `pnpm vitest run scripts/i18n/indexed.test.js` — expected FAIL.

- [ ] **Step 3: Implement** — `scripts/i18n/indexed.js`

```js
// mkt_ui translations are keyed by position. The collapsed path the editor
// advertises (`items[].value`) is stored but never served, so only indexed
// paths are written.
export const indexedStrings = (items, translated) => {
	const at = new Map(items.map((item, i) => [item.key, i]));
	const out = {};
	for (const [key, text] of Object.entries(translated)) {
		if (!at.has(key)) throw new Error(`ui block has no key ${key}; run sync-ui-keys first`);
		out[`items[${at.get(key)}].value`] = text;
	}
	return out;
};
```

`scripts/i18n/push.mjs`:

```js
// node scripts/i18n/push.mjs <locale> — writes every draft in
// .superpowers/i18n/<locale>/ to the CMS, then reads each one back from the
// PUBLIC Delivery API and fails if it is not served translated.
import { readFileSync, readdirSync } from 'node:fs';
import { indexedStrings } from './indexed.js';

const locale = process.argv[2];
if (!['es', 'ca'].includes(locale)) throw new Error('usage: push.mjs es|ca');

const env = Object.fromEntries(
	readFileSync(`${process.env.HOME}/repo/secrets/svitrio/api-paskidev.env`, 'utf8')
		.split('\n').filter((l) => l.includes('=')).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)])
);
const BASE = 'http://172.20.0.1:8100';
const H = { Authorization: `Bearer ${env.SVITRIO_PASKIDEV_API_OPERATOR}`, 'Content-Type': 'application/json' };
const T = `${BASE}/admin/p/web/translations/nodes`;
const put = async (url, body) => {
	const res = await fetch(url, { method: 'PUT', headers: H, body: JSON.stringify(body) });
	if (!res.ok) throw new Error(`PUT ${url}: ${res.status} ${await res.text()}`);
};

const dir = `.superpowers/i18n/${locale}`;
let failed = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
	const draft = JSON.parse(readFileSync(`${dir}/${file}`, 'utf8'));
	const meta = { title: draft.title };
	if (draft.description) meta.seo = { description: draft.description };
	await put(`${T}/${draft.node_id}/${locale}/meta`, meta);

	// Each PUT replaces that block's whole override map, so a draft always
	// carries the complete translation of the block, never a delta.
	for (const [blockId, data] of Object.entries(draft.blocks ?? {})) {
		await put(`${T}/${draft.node_id}/${locale}/blocks/${blockId}`, { data });
	}
	if (draft.strings) {
		const node = (await (await fetch(`${BASE}/admin/p/web/nodes/${draft.node_id}`, { headers: H })).json()).data;
		const block = node.blocks.find((b) => b.type === 'mkt_ui');
		await put(`${T}/${draft.node_id}/${locale}/blocks/${block.id}`, { data: indexedStrings(block.data.items, draft.strings) });
	}

	const served = await (await fetch(`${BASE}/api/p/web/nodes/by-path/${draft.path}?locale=${locale}`)).json();
	const d = served.data ?? served;
	const ok = d.translated && d.title === draft.title;
	if (!ok) failed++;
	console.log(`${ok ? 'ok  ' : 'FAIL'} ${draft.path} -> ${d.title}`);
}
if (failed) { console.error(`${failed} draft(s) not served translated`); process.exit(1); }
```

- [ ] **Step 4:** Run `pnpm vitest run scripts/i18n/indexed.test.js` — expected PASS. Make sure `vitest` picks up `scripts/` (add `include: ['src/**/*.test.js', 'scripts/**/*.test.js']` under `test` in `vitest.config.js` if not).

- [ ] **Step 5: Commit**

`torii save -am "feat(i18n): push translation drafts to the CMS and verify them on the public API"`

---

### Task 7: Spanish

**Files:** drafts in `.superpowers/i18n/es/` (not committed).

- [ ] **Step 1: Inventory.** List what to translate, with ids, paths and block ids:

```bash
set -a; . ~/repo/secrets/svitrio/api-paskidev.env; set +a
curl -s -H "Authorization: Bearer $SVITRIO_PASKIDEV_API_OPERATOR" http://172.20.0.1:8100/api/p/web/nodes \
 | python3 -c "
import sys,json
d=json.load(sys.stdin)['data']; byid={n['id']:n for n in d}
def path(n):
  p=[];x=n
  while x: p.insert(0,x['slug']); x=byid.get(x.get('parent_id'))
  return '/'.join(p)
for n in d:
  m=n.get('meta') or {}
  if n['status']=='published' and (n['slug']=='ui' or m.get('family') or 'devlog.entries' in m.get('source_path','') or 'projects.items' in m.get('source_path','') or 'about.body' in m.get('source_path','')):
    print(n['id'], path(n), [(b['id'],b['type']) for b in n['blocks']])"
```

Expected: the `ui` page, the about page, 12 work entries and 13 notes (counts as of 11-10).

- [ ] **Step 2: Write the drafts.** One JSON per node, format in Task 6. Peninsular Spanish. Keep every number, code span (`marks: [{type:'code'}]` text), product name and URL exactly; translate only text nodes. Rebuild each `doc` with the **same structure** as the English one (same nodes in the same order), so headings and lists survive. Work entries: `description` = Spanish of `meta.excerpt`. Notes: `description` = Spanish of `meta.excerpt`. `ui`: `strings` = every key, Spanish. About: `blocks` only, plus `title`.

`four-projects-one-autumn` already has its Spanish `title` and `description` in the CMS. Its draft still carries both (same values) plus the body.

- [ ] **Step 3: Push.** Run `node scripts/i18n/push.mjs es`. Expected: one `ok` per draft, exit 0.

- [ ] **Step 4: Check the site.** With the Task 3 Step 9 local server: `/es`, `/es/notes`, `/es/work`, `/es/about` and three note pages read in Spanish, chrome included; an English word in the chrome means a key was missed.

- [ ] **Step 5: REVIEW GATE.** Stop. Send Pasqual the local or production URLs of `/es/about` and two notes, and wait for his corrections before Task 8. Apply corrections to the drafts and re-push.

---

### Task 8: Catalan

- [ ] **Step 1:** Write `.superpowers/i18n/ca/` from the **reviewed Spanish and the English**, with the same rules as Task 7 Step 2. Standard Catalan.
- [ ] **Step 2:** Run `node scripts/i18n/push.mjs ca`. Expected: all `ok`.
- [ ] **Step 3:** Check `/ca`, `/ca/notes`, `/ca/work`, `/ca/about` and three notes as in Task 7 Step 4.

---

### Task 9: Deploy and verify live

- [ ] **Step 1: Build and run** (recipe from `.claude/relevos/relevo-paskidev.md`; new tag, never reuse one):

```bash
cd ~/repo/paskidev-website && pnpm build && docker build -t paskidev:0.13.0 .
docker rm -f paskidev && docker run -d --name paskidev --restart unless-stopped \
  --network repo_nerium_network -e ORIGIN=https://paski.dev \
  -e PORTAL_URL=http://172.20.0.1:8102 -e PORTAL_PROJECT=web \
  -e CMS_URL=http://172.20.0.1:8100 -e CMS_PROJECT=web paskidev:0.13.0
```

- [ ] **Step 2: Verify live.**

```bash
for p in / /notes /work /about /es /es/notes /es/work /es/about /ca /ca/notes /ca/work /ca/about /es/notes/four-projects-one-autumn /login /en/notes; do
  printf '%-45s %s %s\n' "$p" "$(curl -s -o /tmp/p.html -w '%{http_code}' https://paski.dev$p)" "$(grep -o '<html lang="[a-z]*"' /tmp/p.html)"
done
```

Expected: 200 with the matching `lang` everywhere except `/en/notes` (404). Then `curl -s https://paski.dev/ca/notes | grep -c 'hreflang'` > 0.

- [ ] **Step 3: Rollback, if anything is off:** `docker rm -f paskidev` and the same `docker run` with `paskidev:0.12.0`.

- [ ] **Step 4: Commit and hand off.** `torii save -am "chore: paski.dev 0.13.0 in English, Spanish and Catalan"`. Update `.claude/relevos/relevo-paskidev.md` (top block) with the new tag and anything left over.
