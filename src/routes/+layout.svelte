<script>
	import '@fontsource/ibm-plex-sans/400.css';
	import '@fontsource/ibm-plex-sans/500.css';
	import '@fontsource/ibm-plex-sans/600.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '../app.css';
	import { page } from '$app/state';

	let { children, data } = $props();

	const s = $derived(data.strings);

	const NAV = $derived([
		{ href: '/notes', label: s['nav.notes'] },
		{ href: '/work', label: s['nav.work'] },
		{ href: '/about', label: s['nav.about'] },
		{ href: '/login', label: s['nav.signin'] }
	]);

	// The home page carries the name as its own heading; everywhere else the
	// header is just a way back.
	const atHome = $derived(page.url.pathname === '/');
</script>

<div class="page">
	<header>
		{#if atHome}
			<h1>{s['site.name']}</h1>
			<p class="sub">{s['site.tagline']}</p>
			<p class="stack">{s['site.stack']}</p>
		{:else}
			<a class="back mono" href="/">{s['site.name']}</a>
		{/if}

		<nav class="mono">
			{#each NAV as item (item.href)}
				<a href={item.href} aria-current={page.url.pathname.startsWith(item.href) ? 'page' : undefined}>
					{item.label}
				</a>
			{/each}
		</nav>
	</header>

	{@render children()}

	<footer class="mono">
		<span>{s['footer.host']}</span>
		<a href="/notes">{s['nav.notes']}</a>
		<a href="/about">{s['nav.about']}</a>
		<a href="/login">{s['nav.signin']}</a>
	</footer>
</div>

<style>
	.page {
		max-width: var(--column);
		margin: 0 auto;
		padding: clamp(3rem, 10vh, 5rem) var(--gutter) 4rem;
	}

	h1 {
		font-size: 1rem;
		font-weight: 600;
	}

	.sub {
		margin-top: 0.15rem;
		color: var(--dim);
	}

	.stack {
		margin-top: 0.5rem;
		color: var(--dim);
		font-family: var(--mono);
		font-size: 0.8125rem;
		letter-spacing: 0.02em;
	}

	.back {
		color: var(--fg);
	}

	.back:hover {
		color: var(--link);
	}

	nav {
		display: flex;
		gap: 1.25rem;
		margin-top: 1.4rem;
	}

	nav a {
		color: var(--dim);
		transition: color 120ms linear;
	}

	nav a:hover,
	nav a[aria-current='page'] {
		color: var(--link);
	}

	footer {
		display: flex;
		gap: 1.25rem;
		margin-top: 3.25rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--rule);
		color: var(--dim);
	}

	footer a:hover {
		color: var(--link);
	}
</style>
