import { expect, test } from '@playwright/test';
import { OG_IMAGE, SITE_URL } from '../src/lib/site.ts';

// What a chat client or crawler sees: each page names the preview image by absolute URL, and the
// image, the sitemap and robots.txt are really served by the built site.
for (const path of ['/', '/projects', '/certs', '/cv', '/how-its-run']) {
	test(`${path} names the link-preview image`, async ({ page }) => {
		await page.goto(path);
		const meta = (property: string) =>
			page.locator(`meta[property="${property}"]`).getAttribute('content');
		expect(await meta('og:image')).toBe(`${SITE_URL}${OG_IMAGE.path}`);
		expect(await meta('og:image:width')).toBe(String(OG_IMAGE.width));
		expect(await meta('og:image:height')).toBe(String(OG_IMAGE.height));
		expect(await meta('og:image:alt')).toBeTruthy();
	});
}

test('the preview image, sitemap and robots.txt are served', async ({ request }) => {
	const image = await request.get(OG_IMAGE.path);
	expect(image.status()).toBe(200);
	expect(image.headers()['content-type']).toBe('image/png');

	const sitemap = await request.get('/sitemap.xml');
	expect(sitemap.status()).toBe(200);
	expect(sitemap.headers()['content-type']).toContain('xml');
	expect(await sitemap.text()).toContain(`<loc>${SITE_URL}/certs</loc>`);

	expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
});
