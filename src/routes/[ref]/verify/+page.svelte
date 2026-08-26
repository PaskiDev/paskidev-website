<script>
	let { data } = $props();
</script>

<svelte:head>
	<title>Sign in — paski.dev</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section>
	<h2 class="section-head">Sign in</h2>
	<p class="what intro">{data.problem}</p>
	<p class="mono again"><a class="link" href="/login">Ask for a new link</a></p>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.intro {
		max-width: 54ch;
		margin-top: 1.1rem;
	}

	.again {
		margin-top: 1.1rem;
	}
</style>
