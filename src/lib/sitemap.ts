import { SITE_URL } from '#lib/site.ts';

/** "/src/routes/certs/+page.svelte" -> "/certs", the home page -> "/". */
export const pathOf = (file: string) =>
	file.replace('/src/routes', '').replace(/\/?\+page\.svelte$/, '') || '/';

// The pages come from the route files themselves, so a new page is listed without anyone
// remembering to add it here.
const pages = Object.keys(import.meta.glob('/src/routes/**/+page.svelte'))
	.map(pathOf)
	.sort();

export const sitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n')}
</urlset>
`;
