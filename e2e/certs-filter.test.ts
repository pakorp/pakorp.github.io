import { expect, test } from '@playwright/test';

const cards = (page: import('@playwright/test').Page) => page.locator('section h2');

test('all certificates show until a filter is picked', async ({ page }) => {
	await page.goto('/certs');
	await expect(cards(page)).toHaveCount(4);
	await expect(page.getByRole('status')).toHaveText('Showing 4 of 4 certificates');
});

test('topic and year filters narrow the list and can be cleared', async ({ page }) => {
	await page.goto('/certs');

	await page.getByRole('button', { name: 'DevOps' }).click();
	await expect(cards(page)).toHaveCount(1);
	await expect(cards(page)).toContainText('DevOps Specialization');
	await expect(page.getByRole('button', { name: 'DevOps' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(page.getByRole('status')).toHaveText('Showing 1 of 4 certificates');

	// DevOps is a 2025 certificate; switching topic to Go then adding 2024 leaves only the Go module.
	await page.getByRole('group', { name: 'Topic' }).getByRole('button', { name: 'Go' }).click();
	await page.getByRole('button', { name: '2024' }).click();
	await expect(cards(page)).toHaveCount(1);
	await expect(cards(page)).toContainText('Go Module Certificate');

	await page.getByRole('group', { name: 'Topic' }).getByRole('button', { name: 'All' }).click();
	await page.getByRole('group', { name: 'Year' }).getByRole('button', { name: 'All' }).click();
	await expect(cards(page)).toHaveCount(4);
});

test('a combination with no match says so and can be reset', async ({ page }) => {
	await page.goto('/certs');
	await page.getByRole('button', { name: 'DevOps' }).click();
	await page.getByRole('button', { name: '2024' }).click();
	await expect(cards(page)).toHaveCount(0);
	await expect(page.getByText('No certificates match.')).toBeVisible();
	await page.getByRole('button', { name: 'Show all' }).click();
	await expect(cards(page)).toHaveCount(4);
});
