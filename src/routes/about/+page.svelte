<script>
	import Signal from '$lib/Signal.svelte';
	let { data } = $props();

	const s = $derived(data.strings);

	// The document arrives flat — heading, content, heading, content. Pairing each
	// heading with what follows it is what lets the page use the same left-rail
	// grid as the work table instead of running down the screen as one ribbon.
	const sections = $derived.by(() => {
		const doc = data.about?.doc ?? [];
		const intro = [];
		const out = [];

		for (const node of doc) {
			if (node.kind === 'heading') {
				// The first heading is his own name, which the masthead and this
				// page's own title already say twice over.
				if (!out.length && !intro.length) continue;
				out.push({ label: node.text, body: [] });
			} else if (out.length) {
				out.at(-1).body.push(node);
			} else {
				intro.push(node);
			}
		}

		return { intro, sections: out };
	});

	// "Toucan.ink — Lead Full Stack Developer (2022–2026)" carries three facts in
	// one string. Split them so the years line up in a column and the eye can run
	// down them; anything that does not match the shape is left alone.
	const ROLE = /^(.+?)\s+—\s+(.+?)\s+\((.+?)\)\s*$/;
	const parse = (text) => {
		const found = ROLE.exec(text);
		return found ? { where: found[1], what: found[2], when: found[3] } : null;
	};
</script>

<svelte:head>
	<title>About — PaskiDev</title>
	<meta
		name="description"
		content="Pasqual Peñalver, lead full stack developer in Barcelona. Database and version-control engines in Rust and Go, and the platforms around them."
	/>
</svelte:head>

<section class="enter">
	<Signal label={s['section.about']} tag="h1" />

	<div class="intro">
		{#each sections.intro as node, index (index)}
			<p>{node.text}</p>
		{/each}
	</div>

	{#each sections.sections as block (block.label)}
		<div class="band">
			<h3 class="label">{block.label}</h3>

			<div class="body">
				{#each block.body as node, index (index)}
					{#if node.kind === 'paragraph'}
						<p class="what">{node.text}</p>
					{:else if node.items.every((item) => parse(item.text))}
						<ul class="roles">
							{#each node.items as item, at (at)}
								{@const role = parse(item.text)}
								<li>
									<span class="where">{role.where}</span>
									<span class="what">{role.what}</span>
									<span class="when">{role.when}</span>
								</li>
							{/each}
						</ul>
					{:else if node.items.every((item) => item.text.length <= 44)}
						<!-- Short items are a set, not a sequence: one line, so the eye
						     reads the group rather than counting the members. -->
						<p class="set">
							{#each node.items as item, at (at)}
								{#if at > 0}<span class="sep">·</span>{/if}
								{#if item.href}
									<a class="link" href={item.href}>{item.text}</a>
								{:else}<span>{item.text}</span>{/if}
							{/each}
						</p>
					{:else}
						<ul class="rows">
							{#each node.items as item, at (at)}
								<li>
									{#if item.href}
										<a class="link" href={item.href}>{item.text}</a>
									{:else}{item.text}{/if}
								</li>
							{/each}
						</ul>
					{/if}
				{/each}
			</div>
		</div>
	{/each}
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.intro {
		max-width: 62ch;
		margin-top: 1.4rem;
	}

	.intro p + p {
		margin-top: 1rem;
	}

	.band {
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr);
		gap: 1rem;
		padding: 1.3rem 0;
		border-top: 1px solid var(--rule);
	}

	.band:first-of-type {
		margin-top: 2.2rem;
	}

	.label {
		font-family: var(--sans);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--dim);
	}

	.body {
		max-width: 62ch;
	}

	.set {
		color: var(--fg);
	}

	.sep {
		margin: 0 0.35rem;
		color: var(--rule-lit);
	}

	.roles {
		display: grid;
		gap: 0.5rem;
	}

	/* Where, what, when — the years in their own column so they can be read as a
	   timeline rather than hunted for inside a sentence. */
	.roles li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 6.5rem;
		gap: 0 1rem;
		align-items: baseline;
	}

	.where {
		font-weight: 500;
	}

	.roles .what {
		grid-row: 2;
		grid-column: 1;
		color: var(--dim);
		font-size: 0.95rem;
	}

	.when {
		grid-row: 1 / 3;
		grid-column: 2;
		align-self: center;
		text-align: right;
		font-family: var(--mono);
		font-size: 0.8125rem;
		color: var(--dim);
	}

	.rows {
		display: grid;
		gap: 0.45rem;
		color: var(--dim);
	}

	@media (max-width: 40rem) {
		.band {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.6rem;
		}

		.roles li {
			grid-template-columns: minmax(0, 1fr);
		}

		.when {
			grid-row: auto;
			grid-column: auto;
			text-align: left;
		}
	}
</style>
