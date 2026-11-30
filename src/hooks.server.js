import { splitPath } from '$lib/locale.js';

// La web es estática (prerenderizada): solo queda poner el idioma en <html lang>.
export const handle = async ({ event, resolve }) => {
	event.locals.customer = null;
	event.locals.locale = splitPath(event.url.pathname).locale;
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', event.locals.locale)
	});
};
