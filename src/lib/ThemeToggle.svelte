<script>
	import { onMount } from 'svelte';

	let { strings } = $props();

	// Three states, in the order a reader expects to cycle them. `system` is the
	// default and stores nothing: an unset preference must keep following the
	// machine, not freeze whatever it happened to be on the day it was clicked.
	const ORDER = ['system', 'light', 'dark'];

	let choice = $state('system');
	let ready = $state(false);

	onMount(() => {
		try {
			const held = localStorage.getItem('theme');
			if (held === 'light' || held === 'dark') choice = held;
		} catch {
			// Blocked storage: stay on system.
		}
		ready = true;
	});

	const cycle = () => {
		choice = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];

		if (choice === 'system') {
			delete document.documentElement.dataset.theme;
		} else {
			document.documentElement.dataset.theme = choice;
		}

		try {
			if (choice === 'system') localStorage.removeItem('theme');
			else localStorage.setItem('theme', choice);
		} catch {
			// The page still changes; only the memory of it is lost.
		}
	};
</script>

<!-- Hidden until mounted: server-rendered it would always claim `system`, and a
     control that lies about its own state for one frame is worse than a late one. -->
{#if ready}
	<button class="theme" type="button" onclick={cycle} aria-label={strings['theme.label']}>
		{strings['theme.' + choice]}
	</button>
{/if}
