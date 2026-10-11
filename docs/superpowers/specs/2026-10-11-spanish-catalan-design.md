# Design: paski.dev in Spanish and Catalan

**Date:** 2026-10-11
**Status:** approved in conversation, pending written review
**Scope:** routing, content loading, chrome strings, SEO tags, and the translated copy itself. Not the visual skin.

## Decisions taken with Pasqual

| Question | Answer |
|---|---|
| What gets translated | Everything: chrome, `/about`, `/work`, and every note (14 today, the long ones included). |
| How the language shows in the URL | English stays unprefixed. Spanish is `/es/...` and Catalan is `/ca/...`. No existing URL changes. |
| Where translations live, who writes them | In the svitrio CMS (tenant `paskidev`, project `web`), as per-locale overrides. Claude writes the first version; Pasqual edits them in the panel. |

Spanish means peninsular Castilian, not Latin American. Dates are European (`11-10-2026` or `2026-10-11`), never month-first.

## 1. Routing

- Every content route moves under an optional parameter: `src/routes/[[lang=locale]]/…`. That covers `/`, `/about`, `/work`, `/notes` and `/notes/[slug]`.
- `src/params/locale.js` matches only `es` and `ca`. `en` is not a valid prefix: `/en/notes` gives a 404, so there is exactly one URL per page per language.
- **Auth routes stay outside the parameter:** `login`, `logout` and `[ref]/verify`. `[ref]` is a dynamic segment, so `/es/verify` would be ambiguous between a ref named `es` and a Spanish route. Magic-link URLs are emailed and must not change.
- The resolved locale goes to `event.locals.locale` in `hooks.server.js`, read from the first path segment. `transformPageChunk` replaces `%lang%` in `app.html`, which becomes `<html lang="%lang%">`.
- Links in templates go through one helper, `href(path, locale)`, so a Spanish page never links into English by accident.

## 2. Content

- `cms.js` takes the locale. `content(fetch, locale)` asks the Delivery API with `?locale=<es|ca>`. English sends no parameter, as today.
- **One cache entry per locale**, with the same TTL (30 s) and timeout (2 s) as today.
- **Fallback, per node:** a node with no translation for the locale renders in English. The API already does this. The page then sets `lang="en"` on that node's article element, so screen readers and search engines are not told English text is Spanish.
- A dead CMS falls back to the baked English copy for every locale, as today. Translations are not baked: the fallback exists to keep the site up, not complete.
- Dates are formatted per locale with an explicit locale argument. No `toLocaleString()` without one.

## 3. Chrome strings

- `strings.js` `DEFAULTS` stays English and stays the compiled fallback.
- The `ui` page's `mkt_ui` block is translated per locale. **Known CMS trap:** a translation written to the collapsed path `items[].value` is accepted and stored, but the Delivery API ignores it. Only indexed paths work: `items[0].value`, `items[1].value`… **Verify by curling the Delivery API with `?locale=`, never by trusting the write response.**
- **Second trap:** `set_translation_block` replaces the block's whole override map, and keys are positional. Always read the current overrides first and send the complete map back.
- Strings that only exist in `DEFAULTS` (never written to the CMS) cannot be translated in the CMS. They are added to the `ui` block in English first, then translated.

## 4. Language switch

- `EN · ES · CA` in the header next to `ThemeToggle`. Each one links to the same page in that language. The current one is marked with `aria-current`.
- No automatic redirect from `Accept-Language`: the URL decides, so a shared link opens in the language it was shared in.

## 5. SEO

- Every page emits `<link rel="alternate" hreflang>` for `en`, `es` and `ca`, plus `x-default` pointing at English.
- The canonical URL is the page's own language version.
- The sitemap lists every route in all three languages. A note without a translation is listed only in English.
- `og:locale` is `en_GB`, `es_ES` or `ca_ES`.

## 6. Translation work

Order: activate the `es` and `ca` locales on project `web` → chrome (`ui`) → `/about` → `/work` → the notes, newest first.

- Spanish goes first, and Pasqual reviews a sample before Catalan starts.
- Numbers, code spans, product names and commands are not translated.
- Note slugs stay English in every language (`/es/notes/four-projects-one-autumn`). A translated slug would need its own redirect map and buys nothing.
- Written through the Admin API (`secrets/svitrio/api-paskidev.env`). The `Svitrio_Paskidev` MCP connector only reaches project `ai`.

## 7. Testing

- vitest: the `locale` matcher; `href()`; per-node fallback to English; hreflang set for a page with and without a translation; one cache entry per locale.
- Live after deploy: each route in all three languages returns 200, has the right `<html lang>`, the right hreflang set, and a body actually in that language. Curl it; do not trust the panel.

## 8. Deploy

The usual recipe in `.claude/relevos/relevo-paskidev.md`: `pnpm build`, `docker build -t paskidev:X.Y.Z` with a new tag (never reuse one), recreate the `paskidev` container. Rollback to `paskidev:0.12.0`.

## Out of scope

Other languages; translated slugs; a translated baked fallback; locale detection from `Accept-Language`.
