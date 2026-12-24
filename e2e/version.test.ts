import { expect, test } from '@playwright/test';

// scripts/check-live.mjs tells what vilde.dev runs from this file.
test('a CI build names the commit it was built from', async ({ request }) => {
	test.skip(!process.env.GITHUB_SHA, 'only CI builds carry a commit');
	const { version } = await (await request.get('/_app/version.json')).json();
	expect(version).toBe(process.env.GITHUB_SHA);
});
