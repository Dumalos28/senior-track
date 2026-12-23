// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Deployed on GitHub Pages as a project site:
 *   SITE_URL   = https://<user>.github.io
 *   BASE_PATH  = /<repo>/
 *
 * Locally (npm run dev / build / preview) both env vars are unset and the
 * site is served from the root: http://localhost:4321/
 * The GitHub Actions workflow supplies the two values during deployment.
 */
const site = process.env.SITE_URL || 'https://senior-track.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
	site,
	base,
	trailingSlash: 'ignore',
	build: { format: 'directory' },

	integrations: [
		sitemap({
			// /404 and the /html → / redirect do not belong in the sitemap.
			filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404') && !page.includes('github.io/html'),
		}),
	],

	vite: {
		plugins: [tailwindcss()],
	},

	devToolbar: { enabled: false },
});
