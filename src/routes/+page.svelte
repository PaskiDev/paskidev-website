<script>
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

<section>
	<h2 class="section-head">{s['section.notes']}</h2>
	<ul class="entries">
		{#each data.notes as note (note.slug)}
			<li>
				<h3><a class="link" href="/notes/{note.slug}">{note.title}</a></h3>
				<p class="what">{note.summary}</p>
				{#if note.figures}<p class="figures">{note.figures}</p>{/if}
				<p class="meta">{note.tag}</p>
			</li>
		{/each}
	</ul>
	<p class="more mono"><a class="link" href="/notes">{s['notes.all']}</a></p>
</section>

<section>
	<h2 class="section-head">{s['section.work']}</h2>
	{#each data.workGroups as group (group.key)}
		<h3 class="group-head">{s['work.' + group.key]}</h3>
		<ul class="rows">
		{#each group.items as item (item.name)}
			<li>
			{#if item.host}
			<a class="link mono" href="https://{item.host}">{item.name}</a>
			{:else}
			<span class="mono">{item.name}</span>
			{/if}
			<p class="what">{item.line}</p>
			<p class="meta">{item.lang}<br /><span class="priority">{s['work.priority.' + item.priority]}</span></p>
			</li>
		{/each}
		</ul>
	{/each}
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.entries li {
		padding: 1.4rem 0;
		border-bottom: 1px solid var(--rule);
	}

	.entries h3 {
		font-weight: 500;
	}

	.entries .what {
		max-width: 62ch;
		margin-top: 0.35rem;
	}

	.entries .figures {
		margin-top: 0.6rem;
	}

	.entries .meta {
		margin-top: 0.35rem;
	}

	.more {
		margin-top: 1.1rem;
	}

	.group-head {
		margin: 1.6rem 0 0.5rem;
		color: var(--dim);
		font-family: var(--mono);
		font-size: 0.8125rem;
		font-weight: 400;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.rows li {
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr) 3.5rem;
		gap: 1rem;
		align-items: baseline;
		padding: 0.7rem 0;
		border-bottom: 1px solid var(--rule);
	}

	.rows .meta {
		text-align: right;
		line-height: 1.35;
	}

	.priority {
		color: var(--rule-lit);
	}

	@media (max-width: 34rem) {
		.rows li {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.15rem;
		}

		.rows .meta {
			text-align: left;
		}
	}
</style>
