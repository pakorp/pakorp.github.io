import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

// Same value as personalInfo.basic.cvUrl; the build makes this PDF from the /cv page.
const CV = '/Paul-Korp-CV.pdf';

// `vite preview` serves SvelteKit's own output, not build/, so the PDF is checked where Pages and
// nginx serve it from: the build folder. (`npm run build` made it, and fails if it is not 1-2 pages.)
test('the build contains the CV as a PDF', () => {
	const pdf = readFileSync(join(process.cwd(), 'build', CV));
	expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
	expect(pdf.length).toBeGreaterThan(20_000);
});

test('home page has a download button and a contact button in the hero and the footer', async ({
	page
}) => {
	await page.goto('/');
	const downloads = page.getByRole('link', { name: 'Download CV' });
	await expect(downloads).toHaveCount(2);
	for (const link of await downloads.all()) {
		await expect(link).toHaveAttribute('href', CV);
		await expect(link).toHaveAttribute('download', '');
	}
	const contacts = page.getByRole('link', { name: 'Get in touch' });
	await expect(contacts).toHaveCount(2);
	for (const link of await contacts.all()) {
		await expect(link).toHaveAttribute('href', /^mailto:.+@.+/);
	}
});

for (const path of ['/projects', '/certs']) {
	test(`${path} has the same buttons in the footer`, async ({ page }) => {
		await page.goto(path);
		await expect(page.getByRole('link', { name: 'Download CV' })).toHaveAttribute('href', CV);
		await expect(page.getByRole('link', { name: 'Get in touch' })).toHaveAttribute(
			'href',
			/^mailto:/
		);
	});
}

test('/cv shows the CV, and printing leaves only the CV', async ({ page }) => {
	await page.goto('/cv');
	await expect(page.getByRole('heading', { level: 2, name: 'Experience' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', CV);
	await expect(page.locator('header')).toBeVisible();

	await page.emulateMedia({ media: 'print' });
	await expect(page.locator('header')).toBeHidden();
	await expect(page.locator('footer')).toBeHidden();
	await expect(page.getByRole('link', { name: 'Download PDF' })).toBeHidden();
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
