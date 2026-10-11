<script>
	import { page } from '$app/state';
	import { href } from '$lib/locale.js';

	const s = $derived(page.data.strings ?? {});
</script>

<svelte:head>
	<title>{(s['head.error.title'] ?? '{status} — paski.dev').replace('{status}', page.status)}</title>
</svelte:head>

<section class="enter">
	<!-- A number this large is what an urban notice panel does with one. -->
	<h1 class="status">{page.status}</h1>
	<p class="what intro">{page.error?.message ?? s['error.notHere']}</p>
	<p class="mono home"><a class="link" href={href('/', page.data.locale ?? 'en')}>{s['error.home'] ?? 'Back to the front'}</a></p>
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.status {
		font-family: var(--sans);
		font-size: 2.75rem;
		font-weight: 600;
		letter-spacing: 0.1em;
		line-height: 1;
	}

	.intro {
		max-width: 54ch;
		margin-top: 1.4rem;
	}

	.home {
		margin-top: 1.1rem;
	}
</style>
