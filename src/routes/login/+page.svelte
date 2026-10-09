<script>
	import { enhance } from '$app/forms';
	import Signal from '$lib/Signal.svelte';
	import { t } from '$lib/strings.js';

	let { data, form } = $props();

	const s = $derived(data.strings);
	let pending = $state(false);
</script>

<svelte:head>
	<title>Sign in — paski.dev</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="enter">
	<Signal label={s['login.title']} />

	{#if data.customer}
		<p class="what intro">
			{s['login.signedInAs']} <span class="figures">{data.customer.email}</span>.
		</p>
		<form method="POST" action="/logout" class="out">
			<button class="button quiet" type="submit">{s['login.signout']}</button>
		</form>
	{:else if form?.sent}
		<p class="what intro">
			{t(s, 'login.sent', { email: form.email })}
		</p>
	{:else}
		<p class="what intro">
			{s['login.intro']}
		</p>

		<form
			class="pane"
			method="POST"
			use:enhance={() => {
				pending = true;
				return async ({ update }) => {
					await update();
					pending = false;
				};
			}}
		>
			<label class="mono" for="email">{s['login.email']}</label>
			<input
				id="email"
				name="email"
				type="email"
				autocomplete="email"
				required
				value={form?.email ?? ''}
			/>
			<button class="button" type="submit" disabled={pending}>
				{pending ? s['login.sending'] : s['login.submit']}
			</button>
		</form>

		{#if form?.problem}
			<p class="problem mono" role="alert">{form.problem}</p>
		{/if}
	{/if}
</section>

<style>
	section {
		margin-top: 3.25rem;
	}

	.intro {
		max-width: 54ch;
		margin-top: 1.1rem;
	}

	form {
		display: grid;
		gap: 0.5rem;
		max-width: 24rem;
		margin-top: 1.6rem;
	}

	form.pane {
		padding: 1.2rem;
	}

	label {
		color: var(--dim);
	}

	/* The inner gloss is the Aero half: a 1px highlight along the top edge of
	   the well, which is what makes a field look recessed. */
	input {
		height: 2.4rem;
		padding: 0 0.6rem;
		background: var(--surface);
		border: 1px solid var(--rule-lit);
		border-radius: 6px;
		box-shadow: inset 0 1px 0 rgb(0 0 0 / 0.05);
		color: var(--fg);
		font-family: var(--mono);
		font-size: 0.8125rem;
	}

	input:focus {
		border-color: var(--act);
		outline: none;
	}

	/* The one filled action on the site. Measured: 5.24 in light, 5.32 in dark. */
	.button {
		justify-self: start;
		height: 2.4rem;
		padding: 0 1.1rem;
		background: var(--act);
		border: 1px solid var(--act);
		border-radius: 999px;
		box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.25);
		color: var(--act-ink);
		font-family: var(--sans);
		font-size: 0.8125rem;
		font-weight: 500;
		letter-spacing: 0.06em;
		cursor: pointer;
		transition:
			filter 120ms linear,
			opacity 120ms linear;
	}

	.button:hover:not(:disabled) {
		filter: brightness(1.08);
	}

	.button:disabled {
		opacity: 0.55;
		cursor: default;
	}

	/* Signing out is not the primary action on this page, so it stays an
	   outline and leaves the fill to the thing that matters. */
	.button.quiet {
		background: none;
		border-color: var(--rule-lit);
		box-shadow: none;
		color: var(--fg);
	}

	.button.quiet:hover:not(:disabled) {
		border-color: var(--act);
		color: var(--act);
		filter: none;
	}

	.out {
		margin-top: 1.1rem;
	}

	.problem {
		margin-top: 0.9rem;
		color: var(--fg);
	}
</style>
