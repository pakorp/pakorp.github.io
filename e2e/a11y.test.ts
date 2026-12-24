import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Automated WCAG 2.1 A/AA checks (axe-core). They catch contrast, missing names and labels, and
// bad ARIA; they don't replace trying the site with a keyboard and a screen reader.
const audit = (page: Page) =>
	new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

for (const path of ['/', '/projects', '/certs', '/cv', '/how-its-run', '/no-such-page']) {
	test(`${path} has no axe violations`, async ({ page }) => {
		await page.goto(path);
		const { violations } = await audit(page);
		expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
	});
}

test('/certs has no axe violations with a filter applied', async ({ page }) => {
	await page.goto('/certs');
	await page.getByRole('button', { name: 'DevOps' }).click();
	const { violations } = await audit(page);
	expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
});
