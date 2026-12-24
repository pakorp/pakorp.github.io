import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { pathOf } from '#lib/sitemap.ts';

// A page that no test opens is a page nobody notices breaking. Every route in src/routes must be
// listed in each check that opens pages one by one (docs/adr/0003-quality-standards.md, item 5).
const routes = Object.keys(import.meta.glob('/src/routes/**/+page.svelte')).map(pathOf);

const lists = [
	['e2e/pages.test.ts', 'loads directly with its title and heading'],
	['e2e/a11y.test.ts', 'axe accessibility check'],
	['e2e/health.test.ts', 'opens without browser errors'],
	['e2e/seo.test.ts', 'link-preview image'],
	['scripts/lighthouse.mjs', 'Lighthouse audit']
];

describe('every route is covered by the checks that open pages', () => {
	it('finds the routes', () => {
		expect(routes).toContain('/');
		expect(routes.length).toBeGreaterThanOrEqual(4);
	});

	for (const [file, what] of lists) {
		it.each(routes)(`${file} lists %s (${what})`, (route) => {
			const text = readFileSync(join(process.cwd(), file), 'utf8');
			expect(text, `${file} does not mention '${route}'`).toContain(`'${route}'`);
		});
	}
});
