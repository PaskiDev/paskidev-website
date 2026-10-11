// Every string the interface says about itself, with its compiled default.
//
// The CMS is the source people edit; this map is the source that always exists.
// A key missing upstream, a CMS that is down, a half-finished translation — all
// of them land here rather than on a blank label.
export const DEFAULTS = {
	'site.name': 'PaskiDev',
	'site.tagline': 'Pasqual Peñalver — lead full stack developer and AI enthusiast, in Barcelona.',
	'site.stack': 'Rust · Go · Elixir · Svelte',

	'lang.label': 'Language',
	'lang.en': 'EN',
	'lang.es': 'ES',
	'lang.ca': 'CA',

	'nav.notes': 'notes',
	'nav.work': 'work',
	'nav.about': 'about me',
	'nav.signin': 'sign in',
	'theme.system': 'system',
	'theme.light': 'light',
	'theme.dark': 'dark',
	'theme.label': 'Theme',
	'footer.host': 'paski.dev',

	'section.notes': 'Notes',
	'section.work': 'Work',
	'work.syrakon': 'With Syrakon',
	'work.personal': 'On my own',
	'work.priority.focus': 'focus',
	'work.priority.active': 'active',
	'work.priority.side': 'side',
	'section.about': 'About me',
	'notes.all': 'all notes',
	'work.all': 'all work',
	'notes.readtime': 'min read',
	'notes.back': 'back to notes',

	'login.title': 'Sign in',
	'login.intro': 'No password. Put in your address and a one-time link comes back by email.',
	'login.email': 'email',
	'login.submit': 'Send the link',
	'login.sending': 'Sending…',
	'login.sent': 'If {email} is on the list, a sign-in link is on its way. The link works once and expires.',
	'login.signedInAs': 'Signed in as',
	'login.signout': 'Sign out',
	'login.badEmail': 'That address is not well-formed.',
	'login.unreachable': 'Could not reach the sign-in service. Try again.',
	'login.refused': 'The sign-in service refused the request.',

	'verify.missingToken': 'That link is missing its token.',
	'verify.unreachable': 'Could not reach the sign-in service. Try the link again.',
	'verify.invalid': 'That link is no longer valid. Links work once, and they expire.',
	'verify.again': 'Ask for a new link',

	'redacted.one': 'passage',
	'redacted.many': 'passages',
	'redacted.needs': 'redacted · needs',
	'redacted.signin': 'sign in',

	'error.notHere': 'That page is not here.',
	'error.home': 'Back to the front',

	'head.home.title': 'PaskiDev',
	'head.home.description':
		'Pasqual Peñalver. Database and version-control engines in Rust and Go. Notes, with the numbers.',
	'head.notes.title': 'Notes — paski.dev',
	'head.notes.description':
		'Problems that were a real fight while building database and version-control engines, and what the fixes cost.',
	'head.work.title': 'Work — paski.dev',
	'head.work.description': 'Public projects: engines, platforms and the sites that carry them.',
	'head.about.title': 'About — PaskiDev',
	'head.about.description':
		'Pasqual Peñalver, lead full stack developer in Barcelona. Database and version-control engines in Rust and Go, and the platforms around them.',
	'head.error.title': '{status} — paski.dev'
};

/** Look a string up and fill its placeholders. Falls back to the compiled map,
 *  then to the key itself — a visible key beats an invisible gap. */
export const t = (strings, key, vars) => {
	let value = strings?.[key] ?? DEFAULTS[key] ?? key;
	if (vars) for (const [name, fill] of Object.entries(vars)) value = value.replaceAll(`{${name}}`, fill);
	return value;
};
