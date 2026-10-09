<script>
	import NoteRow from '$lib/NoteRow.svelte';
	import Signal from '$lib/Signal.svelte';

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

<section class="enter">
	<Signal label={s['section.notes']} />
	<ul class="panels">
		{#each data.notes as note, at (note.slug)}
			<NoteRow {note} strings={s} index={at + 1} glass />
		{/each}
	</ul>
	<p class="more mono"><a class="link" href="/notes">{s['notes.all']}</a></p>
</section>

<section class="enter">
	<Signal label={s['section.work']} />
	<ul class="focus">
		{#each data.focus as item (item.name)}
			<li class:lit={Boolean(item.host)}>
				{#if item.host}
					<a class="link name" href="https://{item.host}">{item.name}</a>
				{:else}
					<span class="name">{item.name}</span>
				{/if}
				<p class="what">{item.line}</p>
				<p class="meta">{item.lang}</p>
			</li>
		{/each}
	</ul>
	<p class="more mono"><a class="link" href="/work">{s['work.all']}</a></p>
</section>

<style>
	section {
		margin-top: 4.5rem;
	}

	/* The three notes are the signage of the front page, so they are the only
	   place a note row wears glass. The material itself comes from NoteRow's
	   `glass` prop, which puts `.pane` on the row — repeating the recipe here
	   would drift from it the first time the material changes. */
	.panels {
		display: grid;
		gap: 0.6rem;
		margin-top: 1.4rem;
	}

	.focus {
		display: grid;
		gap: 0.2rem;
		margin-top: 1.4rem;
	}

	.focus li {
		padding: 0.8rem 0 0.8rem var(--rail);
		border-bottom: 1px solid var(--rule);
	}

	.name {
		font-family: var(--sans);
		font-size: 1.0625rem;
		font-weight: 500;
		letter-spacing: 0.04em;
	}

	.focus .what {
		margin-top: 0.2rem;
	}

	.focus .meta {
		margin-top: 0.2rem;
	}

	.more {
		margin-top: 1.2rem;
	}
</style>
