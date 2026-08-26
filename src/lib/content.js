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
export const WORK = [
	{ name: 'arkeion', line: 'Versioned, audited database engine', lang: 'Rust', host: 'arkeion.tech' },
	{ name: 'svitrio', line: 'Multi-tenant business platform', lang: 'Go', host: 'svitrio.com' },
	{ name: 'quota', line: 'Usage-based billing and quotas', lang: 'Go', host: 'quota.at' },
	{ name: 'inro', line: 'Engine', lang: 'Rust', host: 'inro.syrakon.com' },
	{ name: 'rumb', line: 'Logbook of a browser being built', lang: '—', host: 'rumb.net' },
	{ name: 'ai.paski.dev', line: 'Model catalogue', lang: '—', host: 'ai.paski.dev' }
];

export const noteBySlug = (slug) => NOTES.find((note) => note.slug === slug);

// The log: everything published, of either kind. A video carries the numbers its
// codec earned — before, after, how much came off — and a post carries whatever
// it measured.
//
// `role` is the rung of the svitrio ladder a reader has to reach before the
// video plays: developer < manager < admin < superuser. Posts have no role and
// are public. `developer` is the ladder's floor — every account has it — so a
// video marked developer is simply "anybody signed in".
//
// ⚠ SAMPLES. Every entry below is invented, so the layout can be judged with
// something in it. Delete them (and flip LOGS_ARE_SAMPLES) before this goes
// anywhere near paski.dev.
export const LOGS_ARE_SAMPLES = true;

export const LOGS = [
	{
		slug: 'building-the-storage-engine-1',
		kind: 'video',
		title: 'Building the storage engine, part one',
		published: '2026-08-14',
		role: 'developer',
		summary: 'Laying out pages on disk, and why the first layout was wrong.',
		figures: '412 MB → 124 MB · −70%',
		duration: '11 min',
		body: [
			'The first version put a page header at the front of every page and paid for it on every read. This walks through the layout that replaced it and the measurement that forced the change.'
		]
	},
	{
		slug: 'why-the-wal-is-not-a-queue',
		kind: 'post',
		title: 'Why the write-ahead log is not a queue',
		published: '2026-08-20',
		summary:
			'Both are append-only, and that is where the resemblance stops. Treating one as the other is how you end up fsyncing per message.',
		figures: null,
		body: [
			'A queue is allowed to forget. A write-ahead log is the thing that makes forgetting safe for everybody else, which means it has exactly one consumer and that consumer is recovery.',
			{
				parts: [
					'The rule that falls out of this is short: ',
					{
						gated: 'never fsync on the caller\u2019s thread, batch the flush behind a group commit and let the slowest writer in the batch set the latency',
						role: 'developer'
					},
					'. Everything else about the log follows from that one decision.'
				]
			},
			'Once the log has a second consumer it stops being a log and becomes a protocol, and every durability guarantee has to be restated for the new reader.'
		]
	},
	{
		slug: 'counting-allocations-first',
		kind: 'post',
		title: 'Counting allocations before optimising them',
		published: '2026-08-06',
		summary: 'The hot loop was not slow because of the work it did. It was slow because of the work it asked for.',
		figures: '41 allocs → 6 · 7× fewer',
		body: [
			'Profilers are good at telling you where time goes and bad at telling you why. Counting allocations per operation is cruder and answered the question in an afternoon.'
		]
	},
	{
		slug: 'reading-a-page-from-disk-slowly',
		kind: 'video',
		title: 'Reading a page from disk, slowly',
		published: '2026-07-28',
		role: 'manager',
		summary: 'One read, narrated end to end, at the speed a person can follow.',
		figures: '260 MB → 78 MB · −70%',
		duration: '7 min',
		body: [
			'From the call site down to the syscall and back, with nothing skipped. The point is the number of layers, not the speed of any of them.'
		]
	},
	{
		slug: 'a-merge-without-patch-theory',
		kind: 'post',
		title: 'A merge that does not need patch theory',
		published: '2026-07-22',
		summary:
			'Three-way merge covers the cases people actually hit, and the ones it does not cover are the ones you want a human to see.',
		figures: '3 cases · 0 heuristics',
		body: [
			'Patch theory buys commutation, and commutation buys reordering. If the model never reorders, the cost is real and the benefit is not.'
		]
	},
	{
		slug: 'what-a-commit-actually-writes',
		kind: 'video',
		title: 'What a commit actually writes',
		published: '2026-07-09',
		role: 'admin',
		summary: 'A one-row commit, traced to every byte it puts on disk.',
		figures: '180 MB → 54 MB · −70%',
		duration: '5 min',
		body: ['Where the 25 KB goes, in order, with nothing rounded off.']
	},
	{
		slug: 'range-queries-on-a-versioned-index',
		kind: 'post',
		title: 'Range queries on a versioned index',
		published: '2026-07-03',
		summary: 'Every key carries its history, so a range scan reads more than it returns. Most of that read is avoidable.',
		figures: '1.8 ms → 240 µs · 7.5×',
		body: [
			'The scan was correct and slow: it walked every version of every key in the range and threw almost all of them away. Pushing the visibility check below the iterator fixed it.',
			{
				parts: [
					'The part that is not obvious: ',
					{
						gated: 'the iterator has to know the read snapshot before it seeks, not after, or it pays for the seek twice on every key with more than one live version',
						role: 'manager'
					},
					'. That is the whole of the 7.5\u00d7.'
				]
			}
		]
	}
];

export const LOG_KINDS = [
	{ key: 'all', label: 'all' },
	{ key: 'post', label: 'posts' },
	{ key: 'video', label: 'videos' }
];

const byNewest = (a, b) => b.published.localeCompare(a.published);

export const logsOfKind = (kind) =>
	(kind === 'all' ? [...LOGS] : LOGS.filter((entry) => entry.kind === kind)).sort(byNewest);

export const logBySlug = (slug) => LOGS.find((entry) => entry.slug === slug);
