<script>
	import { NOTES, WORK } from '$lib/content.js';

	const latest = NOTES.slice(0, 3);
</script>

<svelte:head>
	<title>paski.dev — Pasqual Peñalver</title>
	<meta
		name="description"
		content="Pasqual Peñalver. Database and version-control engines in Rust and Go. Notes, with the numbers."
	/>
</svelte:head>

<section>
	<h2 class="section-head">Notes</h2>
	<ul class="entries">
		{#each latest as note (note.slug)}
			<li>
				<h3><a class="link" href="/notes/{note.slug}">{note.title}</a></h3>
				<p class="what">{note.summary}</p>
				<p class="figures">{note.figures}</p>
				<p class="meta">{note.tag}</p>
			</li>
		{/each}
	</ul>
	<p class="more mono"><a class="link" href="/notes">all notes</a></p>
</section>

<section>
	<h2 class="section-head">Work</h2>
	<ul class="rows">
		{#each WORK as item (item.name)}
			<li>
				<a class="link mono" href="https://{item.host}">{item.name}</a>
				<p class="what">{item.line}</p>
				<p class="meta">{item.lang}</p>
			</li>
		{/each}
	</ul>
</section>

<section>
	<h2 class="section-head">Logs</h2>
	<p class="what intro">
		Video stored in the engine and squeezed by the codec written for it. Nothing published yet.
		Each clip will carry its before, after and share.
	</p>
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

	.intro {
		max-width: 62ch;
		margin-top: 1.1rem;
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
