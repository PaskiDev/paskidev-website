<script>
	// A label over a hairline with the signage mark on its left. Seven routes
	// carried this same markup as `.section-head`; this is the one rename worth
	// touching all of them for.
	//
	// `tag` exists because /work needs a secondary signal for its group headings
	// and a component that hardcoded h2 would break the heading order.
	let { label, tag = 'h2', level = 'primary' } = $props();
</script>

<svelte:element this={tag} class="signal" data-level={level}>
	<span class="mark" aria-hidden="true"></span>
	<span class="label">{label}</span>
</svelte:element>

<style>
	.signal {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding-bottom: 0.9rem;
		border-bottom: 1px solid var(--rule);
		color: var(--dim);
		font-family: var(--sans);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}

	/* The mark is signage furniture, not an action, so it is ink and not red:
	   red is reserved for what the reader can act on, and a heading is not.
	   Three ranks of mark — ink, faint, red — keep that distinction legible.
	   2px wide, like the runner rule. */
	.mark {
		flex: none;
		width: 2px;
		height: 0.75rem;
		background: var(--fg);
	}

	.signal[data-level='secondary'] {
		margin-top: 1.6rem;
		padding-bottom: 0.5rem;
		border-bottom: 0;
		letter-spacing: 0.1em;
	}

	.signal[data-level='secondary'] .mark {
		height: 0.6rem;
		background: var(--rule-lit);
	}
</style>
