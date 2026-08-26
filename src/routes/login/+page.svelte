<script>
	import { enhance } from '$app/forms';
	import { t } from '$lib/strings.js';

	let { data, form } = $props();

	const s = $derived(data.strings);
	let pending = $state(false);
</script>

<svelte:head>
	<title>Sign in — paski.dev</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section>
	<h2 class="section-head">{s['login.title']}</h2>

	{#if data.customer}
		<p class="what intro">
			{s['login.signedInAs']} <span class="figures">{data.customer.email}</span>.
		</p>
		<form method="POST" action="/logout" class="out">
			<button class="button" type="submit">{s['login.signout']}</button>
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

	label {
		color: var(--dim);
	}

	input {
		height: 2.4rem;
		padding: 0 0.6rem;
		background: transparent;
		border: 1px solid var(--rule-lit);
		color: var(--fg);
		font-family: var(--mono);
		font-size: 0.8125rem;
	}

	input:focus {
		border-color: var(--link);
		outline: none;
	}

	.button {
		justify-self: start;
		height: 2.4rem;
		padding: 0 0.9rem;
		background: transparent;
		border: 1px solid var(--rule-lit);
		color: var(--fg);
		font-family: var(--mono);
		font-size: 0.8125rem;
		cursor: pointer;
		transition:
			color 120ms linear,
			border-color 120ms linear;
	}

	.button:hover:not(:disabled) {
		color: var(--link);
		border-color: var(--link);
	}

	.button:disabled {
		color: var(--dim);
		cursor: default;
	}

	.out {
		margin-top: 1.1rem;
	}

	.problem {
		margin-top: 0.9rem;
		color: var(--fg);
	}
</style>
