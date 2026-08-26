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
	<ul class="rows">
		{#each data.work as item (item.name)}
			<li>
				{#if item.host}
					<a class="link mono" href="https://{item.host}">{item.name}</a>
				{:else}
					<span class="mono">{item.name}</span>
				{/if}
				<p class="what">{item.line}</p>
				<p class="meta">{item.lang}</p>
			</li>
		{/each}
	</ul>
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
