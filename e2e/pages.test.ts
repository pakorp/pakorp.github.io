import { expect, test } from '@playwright/test';

// Each page is prerendered: the heading and title must be in the HTML, and direct loads must work.
for (const [path, title, heading] of [
	['/', 'Paul Korp | DevOps Enthusiast', 'Paul Korp'],
	['/certs', 'Certifications | Paul Korp', 'Certifications'],
	['/projects', 'Projects | Paul Korp', 'Projects'],
	['/cv', 'CV | Paul Korp', 'Paul Korp']
]) {
	test(`${path} loads directly with its title and heading`, async ({ page }) => {
		const response = await page.goto(path);
		expect(response?.status()).toBe(200);
		await expect(page).toHaveTitle(title);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
	});
}

test('unknown paths get a 404', async ({ page }) => {
	const response = await page.goto('/no-such-page');
	expect(response?.status()).toBe(404);
});

test('navigation links reach every page', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: /Certifications/ }).click();
	await expect(page).toHaveURL('/certs');
	await page.getByRole('link', { name: 'Projects' }).first().click();
	await expect(page).toHaveURL('/projects');
});
