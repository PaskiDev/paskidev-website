<svelte:head>
	<title>Vlogs — paski.dev</title>
	<meta
		name="description"
		content="Video stored in a database engine written from scratch and compressed by a codec written for it."
	/>
</svelte:head>

<section>
	<h2 class="section-head">Vlogs</h2>

	<p class="what intro">
		Video stored in the engine and squeezed by the codec written for it. Nothing published yet.
	</p>
	<p class="what intro">
		When there is, every clip carries three numbers: what it weighed, what it weighs, and the
		share that is left. A compression claim without its numbers is not a claim, and the point of
		putting the video here rather than anywhere else is that the delivery is the demonstration.
	</p>

	<p class="figures pending">awaiting first clip</p>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.intro {
		max-width: 62ch;
		margin-top: 1.1rem;
	}

	.pending {
		margin-top: 1.6rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--rule);
		color: var(--dim);
	}
</style>
