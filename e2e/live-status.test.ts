import { expect, test, type Page } from '@playwright/test';

// The build's CSP is a <meta> tag, so these tests also prove the CSP lets the page read badges.
const badge = (
	health: string,
	sync: string
) => `<svg xmlns="http://www.w3.org/2000/svg" width="131" height="40">
<rect width="131" height="40" fill="#0b612a"/>
<text id="titleText" x="100" y="130">app</text>
<text id="leftText" x="475" y="330">${health}</text>
<text id="rightText" x="1035" y="330">${sync}</text></svg>`;

const serve = (page: Page, status: (app: string) => [string, string] | 'fail') =>
	page.route('https://badges.vilde.dev/api/badge*', (route) => {
		const app = new URL(route.request().url()).searchParams.get('name') ?? '';
		const s = status(app);
		if (s === 'fail') return route.abort();
		return route.fulfill({
			contentType: 'image/svg+xml',
			headers: { 'access-control-allow-origin': '*' },
			body: badge(...s)
		});
	});

test('shows each badge and a summary of how many apps are healthy and synced', async ({ page }) => {
	await serve(page, (app) => (app === 'vault' ? ['Degraded', 'Synced'] : ['Healthy', 'Synced']));
	await page.goto('/');
	await expect(page.getByTestId('live-summary')).toHaveText('· 5 of 6 apps healthy and synced');
	await expect(page.getByRole('img', { name: 'vault: Degraded, Synced' })).toBeVisible();
	await expect(page.getByRole('img', { name: 'portfolio: Healthy, Synced' })).toBeVisible();
});

test('apps whose badge cannot be read are left out, not shown broken', async ({ page }) => {
	await serve(page, (app) => (app === 'argocd' ? 'fail' : ['Healthy', 'Synced']));
	await page.goto('/');
	await expect(page.getByTestId('live-summary')).toHaveText('· 5 of 5 apps healthy and synced');
	await expect(page.getByRole('img', { name: /^argocd:/ })).toHaveCount(0);
});

test('the whole block stays hidden when the cluster cannot be reached', async ({ page }) => {
	await serve(page, () => 'fail');
	await page.goto('/');
	await expect(page.getByRole('link', { name: /Open the live dashboard/ })).toBeVisible();
	await expect(page.getByText('Live from the cluster')).toBeHidden();
});

test('a response that is not an SVG (a proxy error page) is not shown as a badge', async ({
	page
}) => {
	await page.route('https://badges.vilde.dev/api/badge*', (route) =>
		route.fulfill({
			status: 200,
			contentType: 'text/html',
			headers: { 'access-control-allow-origin': '*' },
			body: badge('Healthy', 'Synced')
		})
	);
	await page.goto('/');
	await expect(page.getByRole('link', { name: /Open the live dashboard/ })).toBeVisible();
	await expect(page.getByText('Live from the cluster')).toBeHidden();
	await expect(page.getByRole('img', { name: /Healthy/ })).toHaveCount(0);
});
