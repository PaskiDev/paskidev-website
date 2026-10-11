<script>
	import { LOCALES, href } from '$lib/locale.js';

	let { locale, rest, strings } = $props();
</script>

<nav class="langs mono" aria-label={strings['lang.label']}>
	{#each LOCALES as code, i (code)}
		{#if i > 0}<span aria-hidden="true">·</span>{/if}
		<a
			href={href(rest, code)}
			hreflang={code}
			data-sveltekit-reload
			lang={code}
			aria-current={code === locale ? 'true' : undefined}>{strings[`lang.${code}`]}</a
		>
	{/each}
</nav>

<style>
	.langs {
		display: inline-flex;
		gap: 0.4em;
	}
	[aria-current='true'] {
		text-decoration: underline;
	}
</style>
