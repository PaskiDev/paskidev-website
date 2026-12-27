// Draws the social card of every note, in every language, into static/og.
//
//   pnpm cards            only the cards whose title or date changed
//   pnpm cards --force    all of them, after changing the palette or the fonts
//
// Needs google-chrome-stable and ImageMagick. Chrome opens a few tall pages of
// stacked cards rather than one per card, and magick cuts them apart.
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { createServer } from 'vite';

const run = promisify(execFile);
const root = fileURLToPath(new URL('..', import.meta.url));
const MANIFEST = join(root, 'src/lib/server/note-cards.json');
const OUT = join(root, 'static/og');
const PER_PAGE = 9;

const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const temp = await mkdtemp(join(tmpdir(), 'note-cards-'));
try {
	const { content } = await vite.ssrLoadModule('/src/lib/server/cms.js');
	const { CARD_CSS, HEIGHT, THEME, WIDTH, cardHash, cardHtml } = await vite.ssrLoadModule('/src/lib/server/card.js');
	const { LOCALES } = await vite.ssrLoadModule('/src/lib/locale.js');

	const before = JSON.parse(await readFile(MANIFEST, 'utf8'));
	const force = process.argv.includes('--force');
	const cards = [];
	for (const locale of LOCALES) {
		for (const note of (await content(fetch, locale)).notes) {
			cards.push({ key: `${locale}/${note.slug}`, html: cardHtml(note), hash: cardHash(note) });
		}
	}
	const file = (key) => join(OUT, `${key}.png`);
	const due = cards.filter(({ key, hash }) => force || before[key] !== hash || !existsSync(file(key)));

	const url = (path) => pathToFileURL(join(root, path)).href;
	const styles = [
		'node_modules/@fontsource/barlow/600.css',
		'node_modules/@fontsource/ibm-plex-mono/400.css',
		'src/app.css'
	].map((path) => `<link rel="stylesheet" href="${url(path)}">`).join('');

	await Promise.all(LOCALES.map((locale) => mkdir(join(OUT, locale), { recursive: true })));
	const pages = Array.from({ length: Math.ceil(due.length / PER_PAGE) }, (_, i) =>
		due.slice(i * PER_PAGE, (i + 1) * PER_PAGE)
	);
	await Promise.all(
		pages.map(async (page, i) => {
			const html = join(temp, `${i}.html`);
			const shot = join(temp, `${i}.png`);
			await writeFile(
				html,
				`<!doctype html><html data-theme="${THEME}"><meta charset="utf-8">${styles}<style>${CARD_CSS}</style>${page.map((c) => c.html).join('')}`
			);
			// Headless Chrome takes some of the window for itself, hence the slack.
			await run('google-chrome-stable', [
				'--headless=new', '--hide-scrollbars', '--force-device-scale-factor=1',
				`--user-data-dir=${join(temp, `profile-${i}`)}`,
				`--window-size=${WIDTH + 100},${page.length * HEIGHT + 300}`,
				`--screenshot=${shot}`, pathToFileURL(html).href
			], { timeout: 45_000 });
			await Promise.all(
				page.map(({ key }, n) =>
					run('magick', [shot, '-crop', `${WIDTH}x${HEIGHT}+0+${n * HEIGHT}`, '+repage', '-strip', '-colors', '64', `PNG8:${file(key)}`])
				)
			);
		})
	);

	// Cards of notes that no longer exist.
	const wanted = new Set(cards.map(({ key }) => key));
	for (const locale of LOCALES) {
		for (const name of await readdir(join(OUT, locale))) {
			const key = `${locale}/${name.replace(/\.png$/, '')}`;
			if (name.endsWith('.png') && !wanted.has(key)) await rm(file(key));
		}
	}

	const manifest = Object.fromEntries(cards.map(({ key, hash }) => [key, hash]).sort(([a], [b]) => (a < b ? -1 : 1)));
	await writeFile(MANIFEST, JSON.stringify(manifest, null, '\t') + '\n');
	console.log(`${due.length} drawn, ${cards.length - due.length} unchanged`);
} finally {
	await vite.close();
	await rm(temp, { recursive: true, force: true });
}
