<script>
	import { page } from '$app/state';
	import Prose from '$lib/Prose.svelte';
	import { href } from '$lib/locale.js';
	import { AUTHOR, jsonLdTag, noteJsonLd } from '$lib/share.js';

	let { data } = $props();

	const s = $derived(data.strings);
	const note = $derived(data.note);
</script>

<svelte:head>
	<title>{note.title} — paski.dev</title>
	<meta name="description" content={note.summary} />
	<meta name="author" content={AUTHOR} />
	<meta property="og:title" content={note.title} />
	<meta property="og:description" content={note.summary} />
	{#if note.tag}<meta property="article:published_time" content={note.tag} />{/if}
	{@html jsonLdTag(noteJsonLd(note, page.url.origin, data.locale, data.card))}
</svelte:head>

<article class="enter">
	<p class="meta top">{note.tag}{#if note.readtime}{note.tag ? ' · ' : ''}{note.readtime} {s['notes.readtime']}{/if}</p>
	<h1 lang={note.lang}>{note.title}</h1>
	{#if note.figures}<p class="figures" lang={note.lang}>{note.figures}</p>{/if}

	<div class="body" lang={note.lang}>
		<Prose blocks={data.blocks} />
	</div>


	<p class="mono back"><a class="link" href={href('/notes', data.locale)}>{s['notes.back']}</a></p>
</article>

<style>
	article {
		margin-top: 2.6rem;
		padding-top: 1.6rem;
		border-top: 1px solid var(--rule);
	}

	.top {
		margin-bottom: 0.6rem;
	}

	h1 {
		max-width: 34ch;
		font-family: var(--sans);
		font-size: 1.5rem;
		font-weight: 500;
		line-height: 1.28;
		letter-spacing: 0.01em;
	}

	.figures {
		margin-top: 0.7rem;
	}

	.body {
		max-width: 66ch;
		margin-top: 1.8rem;
	}


	/* The red rule only where the sign-in link is: red marks an action. */

	.back {
		margin-top: 2.4rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--rule);
	}
</style>
