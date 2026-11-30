// Runs before the first paint, from its own file rather than inline: the page is
// served under script-src 'self' with no nonce, so an inline block would be
// blocked and the page would flash the wrong theme on every load.
(function () {
	try {
		var choice = localStorage.getItem('theme');
		if (choice === 'light' || choice === 'dark') {
			document.documentElement.dataset.theme = choice;
		}
	} catch (e) {
		// Private windows and blocked storage: fall through to the system setting.
	}
})();
