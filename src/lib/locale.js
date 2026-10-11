// The site's languages. English is the canonical one and carries no prefix,
// so no URL that existed before translations changed when they arrived.
export const LOCALES = ['en', 'es', 'ca'];
const PREFIXED = ['es', 'ca'];

export const OG_LOCALE = { en: 'en_GB', es: 'es_ES', ca: 'ca_ES' };

export const isPrefixed = (value) => PREFIXED.includes(value);

// A locale is only a whole first segment: `/escape` is not Spanish.
export const splitPath = (pathname) => {
	const match = pathname.match(/^\/(es|ca)(?=\/|$)/);
	if (!match) return { locale: 'en', rest: pathname };
	return { locale: match[1], rest: pathname.slice(3) || '/' };
};

export const href = (path, locale) => {
	if (locale === 'en') return path;
	return path === '/' ? `/${locale}` : `/${locale}${path}`;
};

export const alternates = (rest, origin) => [
	...LOCALES.map((locale) => ({ hreflang: locale, href: origin + href(rest, locale) })),
	{ hreflang: 'x-default', href: origin + rest }
];
