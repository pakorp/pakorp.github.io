import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { OG_IMAGE, SITE_URL } from '#lib/site.ts';
import { pathOf, sitemapXml } from '#lib/sitemap.ts';

const staticFile = (name: string) => readFileSync(join(process.cwd(), 'static', name));

describe('robots.txt', () => {
	it('points crawlers at the sitemap on the canonical host', () => {
		expect(staticFile('robots.txt').toString()).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
	});
});

describe('link-preview image', () => {
	const png = staticFile(OG_IMAGE.path.slice(1));

	it('is a PNG (LinkedIn and others do not read WebP reliably)', () => {
		expect(png.subarray(0, 8)).toEqual(
			Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
		);
	});

	it('has the size the og:image:width/height tags promise', () => {
		// width and height are the first two 32-bit numbers of the IHDR chunk
		expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([OG_IMAGE.width, OG_IMAGE.height]);
	});

	it('stays small enough to load quickly in a chat client', () => {
		expect(png.length).toBeLessThan(1024 * 1024);
	});
});

describe('sitemap.xml', () => {
	it.each([
		['/src/routes/+page.svelte', '/'],
		['/src/routes/certs/+page.svelte', '/certs'],
		['/src/routes/a/b/+page.svelte', '/a/b']
	])('maps %s to %s', (file, path) => {
		expect(pathOf(file)).toBe(path);
	});

	it('lists every page of the site on the canonical host, and nothing else', () => {
		const xml = sitemapXml();
		const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
		expect(locs).toEqual(
			['/', '/certs', '/cv', '/how-its-run', '/projects'].map((p) => `${SITE_URL}${p}`)
		);
	});
});
