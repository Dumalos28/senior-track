/**
 * Path helpers that respect Astro's `base` (needed for GitHub Pages project
 * sites served from https://<user>.github.io/<repo>/).
 */
const rawBase = import.meta.env.BASE_URL || '/';

/** Link to a page. Always ends with a slash, includes the base path. */
export function href(path = ''): string {
	const clean = String(path).replace(/^\/+/, '').replace(/\/+$/, '');
	return clean ? `${rawBase}${clean}/` : rawBase;
}

/** Link to a file in /public (no trailing slash). */
export function asset(path = ''): string {
	return `${rawBase}${String(path).replace(/^\/+/, '')}`;
}
