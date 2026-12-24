import { expect, test } from '@playwright/test';

// Each page is prerendered: the heading and title must be in the HTML, and direct loads must work.
for (const [path, title, heading] of [
	['/', 'Paul Korp | DevOps Enthusiast', 'Paul Korp'],
	['/certs', 'Certifications | Paul Korp', 'Certifications'],
	['/projects', 'Projects | Paul Korp', 'Projects'],
	['/cv', 'CV | Paul Korp', 'Paul Korp'],
	['/how-its-run', 'How this site is run | Paul Korp', 'How this site is run']
]) {
	test(`${path} loads directly with its title and heading`, async ({ page }) => {
		const response = await page.goto(path);
		expect(response?.status()).toBe(200);
		await expect(page).toHaveTitle(title);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
	});
}

test('unknown paths get a 404 and a page that leads back', async ({ page }) => {
	const response = await page.goto('/no-such-page');
	expect(response?.status()).toBe(404);
	await expect(page).toHaveTitle('404 Page not found | Paul Korp');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found');
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
	await page.getByRole('link', { name: 'Back to the home page' }).click();
	await expect(page).toHaveURL('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Paul Korp');
});

for (const [where, landmark] of [
	['the homelab banner', 'main'],
	['the footer', 'contentinfo']
] as const) {
	test(`${where} on the home page links to how the site is run`, async ({ page }) => {
		await page.goto('/');
		const link = page.getByRole(landmark).getByRole('link', { name: /how this site is run/i });
		await link.click();
		await expect(page).toHaveURL('/how-its-run');
		await expect(page.getByRole('heading', { level: 1 })).toHaveText('How this site is run');
	});
}

test('navigation links reach every page', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: /Certifications/ }).click();
	await expect(page).toHaveURL('/certs');
	await page.getByRole('link', { name: 'Projects' }).first().click();
	await expect(page).toHaveURL('/projects');
});
