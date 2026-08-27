<script>
	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>About — PaskiDev</title>
	<meta
		name="description"
		content="Pasqual Peñalver, lead full stack developer in Barcelona. Database and version-control engines in Rust and Go, and the platforms around them."
	/>
</svelte:head>

<section>
	<h2 class="section-head">{s['section.about']}</h2>

	{#if data.about}
		<div class="doc">
			{#each data.about.doc as node, index (index)}
				{#if node.kind === 'heading'}
					<h3 class="head">{node.text}</h3>
				{:else if node.kind === 'paragraph'}
					<p class="what">{node.text}</p>
				{:else if node.items.every((item) => item.text.length <= 42)}
					<!-- Short items are a set, not a sequence: set them on one line so
					     the eye reads the group rather than counting the members. -->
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
	{:else}
		<div class="doc">
			<p class="what">
				I am Pasqual Peñalver, a lead full stack developer in Barcelona. Most of what I build
				sits underneath other people's software: database engines, version control, and the
				plumbing that carries one to the other.
			</p>
		</div>
	{/if}

	<dl class="facts">
		<div><dt class="meta">{s['about.role.label']}</dt><dd>{s['about.role.value']}</dd></div>
		<div><dt class="meta">{s['about.based.label']}</dt><dd>{s['about.based.value']}</dd></div>
		<div><dt class="meta">{s['about.stack.label']}</dt><dd>{s['about.stack.value']}</dd></div>
		<div>
			<dt class="meta">{s['about.email.label']}</dt>
			<dd>
				<a class="link" href="mailto:{s['about.email.value']}">{s['about.email.value']}</a>
			</dd>
		</div>
	</dl>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.doc {
		max-width: 66ch;
		margin-top: 1.4rem;
	}

	.doc .what + .what {
		margin-top: 1rem;
	}

	.head {
		margin: 2rem 0 0.6rem;
		color: var(--dim);
		font-family: var(--mono);
		font-size: 0.8125rem;
		font-weight: 400;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.set {
		color: var(--fg);
	}

	.sep {
		margin: 0 0.35rem;
		color: var(--rule-lit);
	}

	.doc .rows {
		display: grid;
		gap: 0.45rem;
	}

	.doc .rows li {
		color: var(--dim);
	}

	.facts {
		margin: 2.2rem 0 0;
		padding-top: 1.4rem;
		border-top: 1px solid var(--rule);
	}

	.facts div {
		display: grid;
		grid-template-columns: 7.5rem minmax(0, 1fr);
		gap: 1rem;
		padding: 0.4rem 0;
	}

	dt,
	dd {
		margin: 0;
	}

	@media (max-width: 34rem) {
		.facts div {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.1rem;
		}
	}
</style>
