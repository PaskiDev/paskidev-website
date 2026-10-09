<script>
	import NoteRow from '$lib/NoteRow.svelte';
	import Signal from '$lib/Signal.svelte';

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

<section class="enter">
	<Signal label={s['section.notes']} tag="h1" />
	<ul class="entries">
		{#each data.notes as note (note.slug)}
			<NoteRow {note} strings={s} />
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
