import { isPrefixed } from '$lib/locale.js';

export const match = (param) => isPrefixed(param);
