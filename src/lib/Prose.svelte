<script>
	// Renders a redacted body. A hidden passage arrives here as a length and a
	// rung — never as text — so there is nothing for the bar to leak.
	//
	// Every block carries a `kind`; only a paragraph carries `parts`, which is
	// the only place a redaction can appear.
	let { blocks } = $props();
</script>

{#each blocks as block, index (index)}
	{#if block.kind === 'heading'}
		<h3>{block.text}</h3>
	{:else if block.kind === 'list' && block.items.length === 1 && block.items[0].href}
		<!-- A list of one link is a call to action, not a list. -->
		<p class="action"><a href={block.items[0].href}>{block.items[0].text} →</a></p>
	{:else if block.kind === 'list'}
		<ul>
			{#each block.items as item, at (at)}
				<li>
					{#if item.href}<a class="link" href={item.href}>{item.text}</a>{:else}{item.text}{/if}
				</li>
			{/each}
		</ul>
	{:else if block.kind === 'code'}
		<pre><code>{block.text}</code></pre>
	{:else}
		<p>
			{#each block.parts ?? [] as part, at (at)}
				{#if typeof part === 'string'}{part}{:else}<span
						class="redacted"
						style="--chars: {part.redacted}"
						title="Redacted — {part.role} and above"
						aria-label="Redacted passage, {part.role} and above">&nbsp;</span
					>{/if}
			{/each}
		</p>
	{/if}
{/each}

<style>
	p + p,
	ul + p {
		margin-top: 1rem;
	}

	/* A section head is a rule with a label on it, not a big word: the body of
	   a note is document, and the signage scale belongs to the furniture around
	   it. */
	h3 {
		margin-top: 2.2rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--rule);
		font-family: var(--sans);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--dim);
	}

	h3 + p {
		margin-top: 0.9rem;
	}

	.action {
		margin-block: 1.6rem;
	}

	.action a {
		display: inline-block;
		padding: 0.6rem 1rem;
		border: 1px solid var(--rule-lit);
		color: inherit;
		text-decoration: none;
	}

	.action a:hover,
	.action a:focus-visible {
		border-color: currentColor;
	}

	ul {
		margin-top: 1rem;
		padding-left: 1.1rem;
		list-style: none;
	}

	li {
		position: relative;
		margin-top: 0.45rem;
	}

	li::before {
		position: absolute;
		left: -1.1rem;
		content: '—';
		color: var(--dim);
	}

	/* A rule down the side, not a panel. Glass is the interface and the hairline
	   is the document — inside a note the hairline wins, every time. */
	pre {
		margin-top: 1rem;
		padding: 0.15rem 0 0.15rem 1rem;
		overflow-x: auto;
		border-left: 1px solid var(--rule-lit);
	}

	code {
		font-family: var(--mono);
		font-size: 0.8rem;
		line-height: 1.65;
		white-space: pre;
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
