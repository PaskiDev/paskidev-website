<script>
	import Signal from '$lib/Signal.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>Work — paski.dev</title>
	<meta name="description" content="Public projects: engines, platforms and the sites that carry them." />
</svelte:head>

<section class="enter">
	<Signal label={s['section.work']} tag="h1" />
	{#each data.workGroups as group (group.key)}
		<Signal label={s['work.' + group.key]} tag="h3" level="secondary" />
		<ul class="rows">
			{#each group.items as item (item.name)}
				<li class:lit={Boolean(item.host)}>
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

	.rows li {
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr) 4rem 5.5rem;
		gap: 0.15rem 1rem;
		align-items: baseline;
		padding: 0.9rem 0 0.9rem var(--rail);
		border-bottom: 1px solid var(--rule);
	}

	.lang {
		text-align: right;
	}

	/* Attention, stated on the row. The list is already sorted by it, so this
	   only names what the order is already saying.
	   Priority is a state, not an action, so it never takes red: a stepped
	   square carries it, and the ink weight reinforces the step. */
	.priority {
		display: flex;
		gap: 0.4rem;
		align-items: center;
		grid-column: 4;
		justify-content: flex-end;
	}

	.priority::before {
		content: '';
		order: -1;
		flex: none;
		width: 6px;
		height: 6px;
		border: 1px solid currentColor;
	}

	.priority[data-priority='focus'] {
		color: var(--rank-focus);
	}

	.priority[data-priority='focus']::before {
		background: currentColor;
	}

	.priority[data-priority='active'] {
		color: var(--rank-active);
	}

	.priority[data-priority='active']::before {
		background: linear-gradient(to right, currentColor 50%, transparent 50%);
	}

	.priority[data-priority='side'] {
		color: var(--rank-side);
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
			justify-content: flex-start;
		}

		.host {
			grid-column: auto;
		}
	}
</style>
