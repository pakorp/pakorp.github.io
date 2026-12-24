import { expect, test } from '@playwright/test';

// Opens every page in a real browser and fails on anything the browser itself complains about:
// console errors (a Content-Security-Policy violation is one), uncaught exceptions, requests that
// fail, and any 4xx or 5xx response. The CSP is a <meta> tag that lists every host by hand, so a
// forgotten one only shows up here, not in type checks or unit tests.
const pages: [path: string, status: number][] = [
	['/', 200],
	['/projects', 200],
	['/certs', 200],
	['/cv', 200],
	['/how-its-run', 200],
	['/no-such-page', 404]
];

for (const [path, status] of pages) {
	test(`${path} opens without browser errors`, async ({ page, baseURL }) => {
		const problems: string[] = [];
		const own = new URL(path, baseURL).href;

		// The live badges come from the cluster; answer them here so the test doesn't depend on it.
		await page.route('https://badges.vilde.dev/api/badge*', (route) =>
			route.fulfill({
				contentType: 'image/svg+xml',
				headers: { 'access-control-allow-origin': '*' },
				body: '<svg xmlns="http://www.w3.org/2000/svg" width="131" height="40"><text id="leftText">Healthy</text><text id="rightText">Synced</text></svg>'
			})
		);
		page.on('console', (m) => {
			// the browser logs "Failed to load resource" for a deliberate 404 on the page itself
			if (m.type() === 'error' && m.location().url !== own) problems.push(`console: ${m.text()}`);
		});
		page.on('pageerror', (e) => problems.push(`exception: ${e.message}`));
		page.on('requestfailed', (r) => problems.push(`failed: ${r.url()} ${r.failure()?.errorText}`));
		page.on('response', (r) => {
			if (r.status() >= 400 && r.url() !== own) problems.push(`${r.status()}: ${r.url()}`);
		});

		const response = await page.goto(path, { waitUntil: 'networkidle' });
		expect(response?.status()).toBe(status);
		expect(problems).toEqual([]);
	});
}
