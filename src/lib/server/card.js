import { createHash } from 'node:crypto';
import { SITE_CARD } from '$lib/share.js';
import CARDS from './note-cards.json';

// One social card per note and language, drawn by scripts/note-cards.mjs and
// committed under static/og. note-cards.json records what each was drawn from,
// so a test can tell when a title changed and its card did not.
export const WIDTH = 1200;
export const HEIGHT = 630;
// The site's night palette, the same as the /og card. Part of what the hash
// covers, so switching it redraws every card.
export const THEME = 'dark';

const escape = (text) =>
	text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Longer titles step down in size so that none needs more than four lines.
const sizeOf = (title) => (title.length <= 36 ? 92 : title.length <= 60 ? 76 : 66);

// Same tokens and typefaces as the /og card. Red stays on the host alone: it is
// the action the card invites.
export const CARD_CSS = `
* { margin: 0; box-sizing: border-box; }
.card { width: ${WIDTH}px; height: ${HEIGHT}px; padding: 72px 80px; overflow: hidden;
	display: flex; flex-direction: column; justify-content: space-between;
	background: var(--bg); color: var(--fg); }
.row { display: flex; justify-content: space-between; align-items: baseline; }
.mark { font: 600 38px/1 var(--sans); letter-spacing: 0.14em; text-transform: uppercase; }
.date { font: 400 26px/1 var(--mono); letter-spacing: 0.06em; color: var(--dim); }
.title { font-family: var(--sans); font-weight: 600; line-height: 1.12; text-wrap: balance; }
.host { font: 400 28px/1 var(--mono); letter-spacing: 0.1em; text-transform: uppercase; color: var(--act); }
`;

export const cardHtml = ({ title, tag, lang }) =>
	`<div class="card" data-theme="${THEME}" lang="${lang}"><p class="row"><span class="mark">PaskiDev</span><span class="date">${escape(tag)}</span></p>` +
	`<p class="title" style="font-size:${sizeOf(title)}px">${escape(title)}</p><p class="host">paski.dev</p></div>`;

export const cardHash = (note) =>
	createHash('sha256').update(CARD_CSS + cardHtml(note)).digest('hex').slice(0, 10);

// The hash travels in the address because networks cache a card by its URL. A
// note with no card yet shares the site's own.
export const cardPath = (slug, locale, cards = CARDS) => {
	const hash = cards[`${locale}/${slug}`];
	return hash ? `/og/${locale}/${slug}.png?v=${hash}` : SITE_CARD;
};
