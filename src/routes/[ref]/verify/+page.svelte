<script>
	import Signal from '$lib/Signal.svelte';

	let { data } = $props();

	const s = $derived(data.strings);
</script>

<svelte:head>
	<title>Sign in — paski.dev</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="enter">
	<Signal label={s['login.title']} tag="h1" />
	<p class="what intro">{data.problem}</p>
	<p class="mono again"><a class="link" href="/login">{s['verify.again']}</a></p>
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
