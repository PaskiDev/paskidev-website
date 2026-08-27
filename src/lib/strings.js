// Every string the interface says about itself, with its compiled default.
//
// The CMS is the source people edit; this map is the source that always exists.
// A key missing upstream, a CMS that is down, a half-finished translation — all
// of them land here rather than on a blank label.
export const DEFAULTS = {
	'site.name': 'PaskiDev',
	'site.tagline': 'Pasqual Peñalver — lead full stack developer and AI enthusiast, in Barcelona.',
	'site.stack': 'Rust · Go · Elixir · Svelte',

	'nav.notes': 'notes',
	'nav.work': 'work',
	'nav.about': 'about me',
	'nav.signin': 'sign in',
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
	'notes.back': 'back to notes',

	'about.role.label': 'Role',
	'about.role.value': 'Lead full stack developer',
	'about.based.label': 'Based',
	'about.based.value': 'Barcelona',
	'about.stack.label': 'Stack',
	'about.stack.value': 'Rust · Go · Elixir · Svelte',
	'about.email.label': 'Email',
	'about.email.value': 'public@paski.dev',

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
	'error.home': 'Back to the front'
};

/** Look a string up and fill its placeholders. Falls back to the compiled map,
 *  then to the key itself — a visible key beats an invisible gap. */
export const t = (strings, key, vars) => {
	let value = strings?.[key] ?? DEFAULTS[key] ?? key;
	if (vars) for (const [name, fill] of Object.entries(vars)) value = value.replaceAll(`{${name}}`, fill);
	return value;
};
