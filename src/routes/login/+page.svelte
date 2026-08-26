<script>
	import { enhance } from '$app/forms';

	let { data, form } = $props();
	let pending = $state(false);
</script>

<svelte:head>
	<title>Sign in — paski.dev</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section>
	<h2 class="section-head">Sign in</h2>

	{#if data.customer}
		<p class="what intro">Signed in as <span class="figures">{data.customer.email}</span>.</p>
		<form method="POST" action="/logout" class="out">
			<button class="button" type="submit">Sign out</button>
		</form>
	{:else if form?.sent}
		<p class="what intro">
			If <span class="figures">{form.email}</span> is on the list, a sign-in link is on its way.
			The link works once and expires.
		</p>
	{:else}
		<p class="what intro">
			No password. Put in your address and a one-time link comes back by email.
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
			<label class="mono" for="email">email</label>
			<input
				id="email"
				name="email"
				type="email"
				autocomplete="email"
				required
				value={form?.email ?? ''}
			/>
			<button class="button" type="submit" disabled={pending}>
				{pending ? 'Sending…' : 'Send the link'}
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
