<script>
	// The source of static/og.png, kept as a route rather than a hand-drawn SVG
	// so the card is built from the real tokens and the real Barlow webfont. No
	// rasteriser is needed at build time: open /og and capture it once at
	// 1200x630, as README's "Social card" section describes.
	//
	// The card carries no sentence, only the name, the stack and the host, so one
	// image serves en, es and ca instead of three.
	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>og:image source — 1200x630</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<!-- Forced to the night palette, like the cards of the notes: a social card is
     read on someone else's timeline, and it must not follow the capturer's
     system theme. -->
<div class="card" data-theme="dark">
	<p class="mark">{s['site.name']}</p>

	<div class="stack pane">
		<span class="mono">{s['site.stack']}</span>
	</div>

	<!-- The one red thing, and it is the action the card invites: the click
	     through. Red still means something you can act on. -->
	<p class="host mono">{s['footer.host']}</p>
</div>

<style>
	.card {
		box-sizing: border-box;
		width: 1200px;
		height: 630px;
		padding: 5rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 2.5rem;
		background: var(--bg);
		color: var(--fg);
	}

	.mark {
		font-family: var(--sans);
		font-size: 6rem;
		font-weight: 600;
		letter-spacing: 0.14em;
		line-height: 1;
		text-transform: uppercase;
	}

	.stack {
		align-self: flex-start;
		padding: 1.1rem 1.5rem;
	}

	.stack .mono {
		font-size: 1.5rem;
		letter-spacing: 0.06em;
		color: var(--dim);
	}

	.host {
		font-size: 1.75rem;
		letter-spacing: 0.1em;
		color: var(--act);
		text-transform: uppercase;
	}
</style>
