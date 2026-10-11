<script>
	import Prose from '$lib/Prose.svelte';
	import { href } from '$lib/locale.js';

	let { data } = $props();

	const s = $derived(data.strings);
	const note = $derived(data.note);
</script>

<svelte:head>
	<title>{note.title} — paski.dev</title>
	<meta name="description" content={note.summary} />
</svelte:head>

<article class="enter">
	<p class="meta top">{note.tag}{#if note.readtime}{note.tag ? ' · ' : ''}{note.readtime} {s['notes.readtime']}{/if}</p>
	<h1 lang={note.lang}>{note.title}</h1>
	{#if note.figures}<p class="figures" lang={note.lang}>{note.figures}</p>{/if}

	<div class="body" lang={note.lang}>
		<Prose blocks={data.blocks} />
	</div>

	{#if data.hidden}
		<!-- Glass always; the red rule only when the sign-in link is present. -->
		<p class="hidden-note pane mono" class:acting={!data.signedIn} role="note">
			{data.hidden}
			{data.hidden === 1 ? s['redacted.one'] : s['redacted.many']}
			{s['redacted.needs']}
			<span class="figures">{data.needs}</span>
			{#if !data.signedIn}· <a class="link" href="/login">{s['redacted.signin']}</a>{/if}
		</p>
	{/if}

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

	.hidden-note {
		margin-top: 1.6rem;
		padding: 0.9rem 1rem;
		border-radius: 0 10px 10px 0;
		color: var(--dim);
	}

	/* The red rule only where the sign-in link is: red marks an action. */
	.hidden-note.acting {
		border-left: 2px solid var(--act-lit);
	}

	.back {
		margin-top: 2.4rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--rule);
	}
</style>
