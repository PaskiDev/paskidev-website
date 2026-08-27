<script>
	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>Work — paski.dev</title>
	<meta name="description" content="Public projects: engines, platforms and the sites that carry them." />
</svelte:head>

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
			<p class="meta lang">{item.lang}</p>
			<p class="meta priority" data-priority={item.priority}>
				{s['work.priority.' + item.priority]}
			</p>
			{#if item.host}<p class="meta host">{item.host}</p>{/if}
			</li>
		{/each}
		</ul>
	{/each}
</section>

<style>
	section {
		margin-top: 3.25rem;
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
		grid-template-columns: 8.5rem minmax(0, 1fr) 4rem 5rem;
		gap: 0.15rem 1rem;
		align-items: baseline;
		padding: 0.9rem 0;
		border-bottom: 1px solid var(--rule);
	}

	.lang {
		text-align: right;
	}

	/* Attention, stated on the row. The list is already sorted by it, so this
	   only names what the order is already saying. */
	.priority {
		grid-column: 4;
		text-align: right;
	}

	.host {
		grid-column: 2 / 5;
	}

	@media (max-width: 34rem) {
		.rows li {
			grid-template-columns: minmax(0, 1fr);
		}

		.lang,
		.priority {
			grid-column: auto;
			text-align: left;
		}

		.host {
			grid-column: auto;
		}
	}
</style>
