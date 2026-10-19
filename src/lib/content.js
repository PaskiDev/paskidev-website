// Single source for the site's content until it moves to the svitrio CMS.
//
// DRAFTS — every note below is real work, but the wording and what is safe to
// publish is Pasqual's call. Replace or approve entry by entry.
export const NOTES = [
	{
		slug: 'a-commit-costs-25-kb',
		title: 'A commit costs 25 KB, not a row',
		tag: 'arkeion',
		summary:
			'A versioned store gets sized by row count, so it gets sized wrong. The unit that costs is the commit.',
		figures: '25 KB / commit · 3.7× smaller than SQLite · compression on',
		body: [
			'The instinct when sizing a database is to count rows. In a versioned store that instinct is wrong, and it is wrong by a wide margin: the cost does not follow the number of rows, it follows the number of commits. Writing one row and writing a thousand in the same commit land in roughly the same place.',
			'Once that is the model, the tuning question changes. It stops being "how do I make rows cheaper" and becomes "how do I stop writing commits I do not need" — batching, in other words, which is a scheduling problem rather than a storage one.',
			'The second half is compression. With it switched on the same dataset ends up smaller than SQLite holds it, which is not the result anybody expects from a store that also keeps every previous version of the data.'
		]
	},
	{
		slug: 'iliad-at-2-11-bits-per-character',
		title: '1.2 MB to 300 KB at 2.11 bits per character',
		tag: 'compression',
		summary:
			'A context-mixing codec against a plain-text classic, and a baseline deliberately frozen so it stays one.',
		figures: '1.2 MB → 300 KB · 25% · 2.11 bpc',
		body: [
			'The test corpus is a plain-text classic, which is a good choice precisely because it is boring: no structure to exploit, no schema to lean on, just prose. What is left is the model.',
			'Version one is frozen. That is the part worth arguing for: a baseline you are still allowed to edit is not a baseline, it is a moving target that quietly absorbs every later improvement and makes all of them look free.',
			'Everything after this has to beat 2.11 bits per character on the same input, under the same rules, or it does not count.'
		]
	},
	{
		slug: 'the-ram-ceiling-was-not-the-cache',
		title: 'The RAM ceiling was not the cache',
		tag: 'arkeion',
		summary:
			'A 64 MiB cache reads like a reservation and behaves like a ceiling. The memory worth chasing was somewhere else.',
		figures: '64 MiB cap · measured before touching anything',
		body: [
			'The obvious suspect in a memory investigation is always the biggest number in the configuration file. Here that was a 64 MiB cache, and it was the wrong suspect: the figure is a ceiling the process grows into with use, not a block it reserves up front.',
			'The candidate that actually mattered was a cap counted in entries rather than in bytes — which means the ceiling it enforces is not a memory ceiling at all, it is whatever those entries happen to weigh.',
			'The rule this leaves behind: measure resident memory before changing anything. A configuration value is a claim about intent, not a measurement.'
		]
	}
];

// Public and live. Descriptions want your own words — `inro` especially.
//
// `priority` is not decoration: it sorts the list, and the front page shows only
// the `focus` items. It is carried here too because the CMS is allowed to be
// down, and a fallback that renders half a page is not one.
export const WORK = [
	{
		name: 'arkeion',
		line: 'Versioned, audited database engine',
		lang: 'Rust',
		host: 'arkeion.tech',
		priority: 'side'
	},
	{
		name: 'svitrio',
		line: 'Multi-tenant business platform',
		lang: 'Go',
		host: 'svitrio.com',
		priority: 'focus'
	},
	{
		name: 'papaya',
		line: 'Notes, mail and calendar manager',
		lang: 'Rust',
		host: 'papaya.zip',
		priority: 'focus'
	},
	{
		name: 'tinta',
		line: 'Publishing to Threads with formatting, API first',
		lang: 'Go',
		host: 'tinta.re',
		priority: 'focus'
	},
	{
		name: 'quota',
		line: 'Application-level rate limiting, WAF and threat intelligence',
		lang: 'Rust',
		host: 'quota.at',
		priority: 'active'
	},
	{ name: 'inro', line: 'Engine', lang: 'Rust', host: 'inro.syrakon.com', priority: 'active' },
	{
		name: 'rumb',
		line: 'Logbook of a browser being built',
		lang: '—',
		host: 'rumb.net',
		priority: 'active'
	},
	{
		name: 'ai.paski.dev',
		line: 'Model catalogue',
		lang: '—',
		host: 'ai.paski.dev',
		priority: 'side'
	}
];

export const noteBySlug = (slug) => NOTES.find((note) => note.slug === slug);
