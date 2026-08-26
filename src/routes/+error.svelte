<script>
	import { page } from '$app/state';

	const s = $derived(page.data.strings ?? {});
</script>

<svelte:head>
	<title>{page.status} — paski.dev</title>
</svelte:head>

<section>
	<h2 class="section-head">{page.status}</h2>
	<p class="what intro">{page.error?.message ?? s['error.notHere']}</p>
	<p class="mono home"><a class="link" href="/">{s['error.home'] ?? 'Back to the front'}</a></p>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.intro {
		max-width: 54ch;
		margin-top: 1.1rem;
	}

	.home {
		margin-top: 1.1rem;
	}
</style>
