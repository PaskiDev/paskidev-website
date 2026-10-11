<script>
	import NoteRow from '$lib/NoteRow.svelte';
	import Signal from '$lib/Signal.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>{s['head.notes.title']}</title>
	<meta
		name="description"
		content={s['head.notes.description']}
	/>
</svelte:head>

<section class="enter">
	<Signal label={s['section.notes']} tag="h1" />
	<ul class="entries">
		{#each data.notes as note (note.slug)}
			<NoteRow {note} strings={s} locale={data.locale} />
		{/each}
	</ul>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	/* No glass here. This is document: the hairlines in NoteRow do the work and
	   the reading density is the point. */
	.entries {
		margin-top: 0.6rem;
	}
</style>
