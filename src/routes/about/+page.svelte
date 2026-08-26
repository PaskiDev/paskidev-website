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

	<div class="prose">
		{#if data.about}
			{#each data.about.body as paragraph, index (index)}
				<p>{paragraph}</p>
			{/each}
		{:else}
		<p>
			I am Pasqual Peñalver, a lead full stack developer in Barcelona. Most of what I build sits
			underneath other people's software: database engines, version control, and the plumbing
			that carries one to the other.
		</p>
		<p>
			I work as part of Syrakon, a group of developers making tools for developers. The public
			projects are listed under <a class="link" href="/work">work</a>; the problems they handed
			me are under <a class="link" href="/notes">notes</a>.
		</p>
		<p>
			Rust and Go for the engines, Elixir and Svelte for the parts people touch. I follow what AI
			tooling is doing closely and use it where it earns its place.
		</p>
		{/if}
	</div>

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

	.prose {
		max-width: 62ch;
		margin-top: 1.4rem;
		color: var(--dim);
	}

	.prose p + p {
		margin-top: 1rem;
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
