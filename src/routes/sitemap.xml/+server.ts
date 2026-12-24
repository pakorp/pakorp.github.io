import { sitemapXml } from '#lib/sitemap.ts';

// Prerendered to sitemap.xml (see src/lib/sitemap.ts for where the page list comes from).
export const prerender = true;

export const GET = () =>
	new Response(sitemapXml(), { headers: { 'content-type': 'application/xml' } });
