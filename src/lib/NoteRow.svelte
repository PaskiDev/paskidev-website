<script>
	// One note as it appears in a list. The front page and /notes carried this
	// markup word for word; `index` is the only difference between them, and it
	// is what turns the front page's three entries into numbered signage.
	import { href } from './locale.js';

	let { note, strings, locale = 'en', index = null, glass = false } = $props();

	// Built here rather than in the template so that a note with neither a tag
	// nor a reading time renders no element at all, instead of an empty
	// paragraph or a stray separator.
	const meta = $derived(
		[note.tag, note.readtime ? `${note.readtime} ${strings['notes.readtime']}` : null]
			.filter(Boolean)
			.join(' · ')
	);
</script>

<li class="row lit" class:pane={glass} lang={note.lang}>
	{#if index !== null}
		<span class="count mono" aria-hidden="true">{String(index).padStart(2, '0')}</span>
	{/if}
	<h3 class="title"><a class="link" href={href('/notes/' + note.slug, locale)}>{note.title}</a></h3>
	<p class="what">{note.summary}</p>
	{#if note.figures}<p class="figures">{note.figures}</p>{/if}
	{#if meta}<p class="meta">{meta}</p>{/if}
</li>

<style>
	.row {
		padding: 1.4rem 0 1.4rem var(--rail);
		border-bottom: 1px solid var(--rule);
	}

	/* On the front page a row is signage and wears glass, so it loses the
	   hairline it uses as a document row. */
	.row.pane {
		padding: 1.3rem 1.2rem;
		border-bottom: 0;
		border-radius: 0 10px 10px 0;
	}

	.count {
		display: block;
		margin-bottom: 0.4rem;
		color: var(--dim);
		letter-spacing: 0.12em;
	}

	.title {
		font-family: var(--sans);
		font-size: 1.0625rem;
		font-weight: 500;
	}

	.what {
		max-width: 62ch;
		margin-top: 0.35rem;
	}

	.figures {
		margin-top: 0.6rem;
	}

	.meta {
		margin-top: 0.35rem;
	}
</style>
