import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const prerender = true;

export const GET: APIRoute = ({ site: configured }) => {
	const base = configured ?? new URL(site.url);
	const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');
	const sitemap = new URL(`${basePath}/sitemap-index.xml`, base).href;

	const body = ['User-agent: *', 'Allow: /', '', `Sitemap: ${sitemap}`, ''].join('\n');

	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
