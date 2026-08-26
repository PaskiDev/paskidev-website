<script>
	// Renders a redacted body. A hidden passage arrives here as a length and a
	// rung — never as text — so there is nothing for the bar to leak.
	let { blocks } = $props();
</script>

{#each blocks as block, index (index)}
	<p>
		{#each block.parts as part, at (at)}
			{#if typeof part === 'string'}{part}{:else}<span
					class="redacted"
					style="--chars: {part.redacted}"
					title="Redacted — {part.role} and above"
					aria-label="Redacted passage, {part.role} and above">&nbsp;</span
				>{/if}
		{/each}
	</p>
{/each}

<style>
	p + p {
		margin-top: 1rem;
	}

	.redacted {
		display: inline-block;
		width: calc(var(--chars) * 0.5ch);
		height: 1em;
		margin-bottom: -0.15em;
		background: var(--rule-lit);
		vertical-align: baseline;
	}
</style>
