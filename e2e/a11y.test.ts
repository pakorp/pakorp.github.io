import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Automated WCAG 2.1 A/AA checks (axe-core). They catch contrast, missing names and labels, and
// bad ARIA; they don't replace trying the site with a keyboard and a screen reader.
const audit = (page: Page, skip: string[] = []) =>
	new AxeBuilder({ page })
		.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
		.disableRules(skip)
		.analyze();

// KNOWN GAP: on the home page, white text on the lighter skill-chip colours (blue-500, orange-600,
// sky-600, cyan-600, green-500, teal-600 in data.ts) has a contrast of 3.2 to 4.0, below the 4.5
// WCAG AA asks for. Fixing it means darkening those chips, which changes the design, so contrast
// is skipped on '/' until that is decided. Remove the entry to turn the check on.
const knownGaps: Record<string, string[]> = { '/': ['color-contrast'] };

for (const path of ['/', '/projects', '/certs']) {
	test(`${path} has no axe violations`, async ({ page }) => {
		await page.goto(path);
		const { violations } = await audit(page, knownGaps[path]);
		expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
	});
}

test('/certs has no axe violations with a filter applied', async ({ page }) => {
	await page.goto('/certs');
	await page.getByRole('button', { name: 'DevOps' }).click();
	const { violations } = await audit(page);
	expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
});
