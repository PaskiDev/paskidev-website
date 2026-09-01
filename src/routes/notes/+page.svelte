<script>
	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>Notes — paski.dev</title>
	<meta
		name="description"
		content="Problems that were a real fight while building database and version-control engines, and what the fixes cost."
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
				<p class="meta">{note.tag}{#if note.readtime}{note.tag ? ' · ' : ''}{note.readtime} {s['notes.readtime']}{/if}</p>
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
</style>
