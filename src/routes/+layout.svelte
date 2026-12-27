<script>
	import { page } from '$app/state';
	import ThemeToggle from '$lib/ThemeToggle.svelte';
	import LangSwitch from '$lib/LangSwitch.svelte';
	import '@fontsource/barlow/400.css';
	import '@fontsource/barlow/500.css';
	import '@fontsource/barlow/600.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '../app.css';
	import { href, alternates, OG_LOCALE } from '$lib/locale.js';
	import { SOCIAL } from '$lib/social.js';
	import { FEDIVERSE, SITE_CARD, X_HANDLE } from '$lib/share.js';

	let { children, data } = $props();

	const s = $derived(data.strings);
	const strings = $derived(data.strings);

	const NAV = $derived([
		{ path: '/notes', href: href('/notes', data.locale), label: s['nav.notes'] },
		{ path: '/work', href: href('/work', data.locale), label: s['nav.work'] },
		{ path: '/about', href: href('/about', data.locale), label: s['nav.about'] }
	]);

	// The home page carries the name as its own heading; everywhere else the
	// header is just a way back.
	const localized = $derived(!page.error);

	const atHome = $derived(data.rest === '/');
</script>

<svelte:head>
	{#if localized}
		{#each alternates(data.rest, page.url.origin) as alt (alt.hreflang)}
			<link rel="alternate" hreflang={alt.hreflang} href={alt.href} />
		{/each}
		<link rel="canonical" href={page.url.origin + href(data.rest, data.locale)} />
		<meta property="og:locale" content={OG_LOCALE[data.locale]} />
		<!-- Mirrors the canonical rather than the request, so a share of /es/notes
		     does not advertise itself under two addresses. -->
		<meta property="og:url" content={page.url.origin + href(data.rest, data.locale)} />
	{/if}

	<!-- Site-level social tags; only og:type and the image change, for a note. Deliberately
	     no og:title and no og:description: every route already sets its own
	     title and description, notes add their own og: pair, and one site-level
	     og:title would overwrite all of them. A scraper that finds no og:title falls back to <title>, which is
	     the per-page string we want.
	     The site's card is captured from /og, a note's is drawn by
	     scripts/note-cards.mjs — see README, "Social card". -->
	<meta property="og:type" content={page.data.note ? 'article' : 'website'} />
	<meta property="og:site_name" content={s['site.name']} />
	<meta property="og:image" content={page.url.origin + (page.data.card ?? SITE_CARD)} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={s['site.name'] + ' — ' + (page.data.note?.title ?? s['site.stack'])} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content={X_HANDLE} />
	<meta name="twitter:creator" content={X_HANDLE} />
	<meta name="fediverse:creator" content={FEDIVERSE} />
</svelte:head>

<div class="page">
	<header class:signage={atHome} class:bar={!atHome} class:pane={!atHome}>
		{#if atHome}
			<h1>{s['site.name']}</h1>
			<p class="sub">{s['site.tagline']}</p>
			<p class="stack mono">{s['site.stack']}</p>
		{:else}
			<a class="back" href={href('/', data.locale)}>{s['site.name']}</a>
		{/if}

		<nav>
			{#each NAV as item (item.href)}
				<a
					class="pill"
					href={item.href}
					aria-current={data.rest.startsWith(item.path) ? 'page' : undefined}
				>
					{item.label}
				</a>
			{/each}
			{#if localized}
				<LangSwitch locale={data.locale} rest={data.rest} strings={s} />
			{/if}
			<ThemeToggle {strings} />
		</nav>
	</header>

	{@render children()}

	<footer class="mono">
		<span>{s['footer.host']}</span>
		<a href={href('/notes', data.locale)}>{s['nav.notes']}</a>
		<a href={href('/about', data.locale)}>{s['nav.about']}</a>
		<span class="social">
			{#each SOCIAL as { name, href, icon } (name)}
				<a rel="me" {href} aria-label={name} title={name}>
					<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
						<path d={icon} />
					</svg>
				</a>
			{/each}
		</span>
	</footer>
</div>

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
		border-radius: 0 0 10px 10px;
		background:
			linear-gradient(var(--glass), var(--glass)),
			color-mix(in srgb, var(--bg) 85%, transparent);
	}

	@supports not (backdrop-filter: blur(1px)) {
		.bar {
			background: var(--surface);
		}
	}

	.back {
		color: var(--fg);
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		transition: color 120ms linear;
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

	/* The current route is told by a 2px mark beneath it, not a colour change.
	   This sits above :hover so hover still wins on the page you are on. */
	.pill[aria-current='page'] {
		color: var(--fg);
	}

	.pill:hover,
	nav :global(.theme:hover) {
		background: var(--glass);
		border-color: var(--glass-edge);
		box-shadow: inset 0 1px 0 var(--glass-edge);
		color: var(--act);
	}

	/* The mark itself. */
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
		align-items: center;
		gap: 1.25rem;
		margin-top: 3.25rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--rule);
		color: var(--dim);
	}

	.social {
		display: flex;
		gap: 0.5rem;
		margin-left: auto;
	}

	/* Padding widens the target to 26px without making the icon any larger. */
	.social a {
		display: inline-flex;
		padding: 4px;
	}

	footer a:hover {
		color: var(--act);
	}
</style>
