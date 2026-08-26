<script>
	import { WORK } from '$lib/content.js';
</script>

<svelte:head>
	<title>Work — paski.dev</title>
	<meta name="description" content="Public projects: engines, platforms and the sites that carry them." />
</svelte:head>

<section>
	<h2 class="section-head">Work</h2>
	<ul class="rows">
		{#each WORK as item (item.name)}
			<li>
				<a class="link mono" href="https://{item.host}">{item.name}</a>
				<p class="what">{item.line}</p>
				<p class="meta lang">{item.lang}</p>
				<p class="meta host">{item.host}</p>
			</li>
		{/each}
	</ul>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.rows li {
		display: grid;
		grid-template-columns: 8.5rem minmax(0, 1fr) 3.5rem;
		gap: 0.15rem 1rem;
		align-items: baseline;
		padding: 0.9rem 0;
		border-bottom: 1px solid var(--rule);
	}

	.lang {
		text-align: right;
	}

	.host {
		grid-column: 2 / 4;
	}

	@media (max-width: 34rem) {
		.rows li {
			grid-template-columns: minmax(0, 1fr);
		}

		.lang {
			text-align: left;
		}

		.host {
			grid-column: auto;
		}
	}
</style>
