import lint from '@commitlint/lint';
import load from '@commitlint/load';
import { beforeAll, describe, expect, it } from 'vitest';

// What commitlint.config.js accepts and rejects: the commit-msg hook and the PR title check both
// apply exactly these rules, so a squash-merged PR title lands on main as a valid commit.
type LintOptions = NonNullable<Parameters<typeof lint>[2]>;
let check: (message: string) => Promise<{ valid: boolean; errors: { name: string }[] }>;

beforeAll(async () => {
	const config = await load({}, { cwd: process.cwd() });
	check = (message) =>
		lint(message, config.rules, {
			parserOpts: config.parserPreset?.parserOpts as LintOptions['parserOpts'],
			ignores: config.ignores,
			defaultIgnores: config.defaultIgnores
		});
});

describe('Conventional Commits', () => {
	it.each([
		'feat(certs): filter by topic and year',
		'fix: stop the preview server leaking',
		'docs: add a pull request template',
		'ci: run verify on pull requests',
		'chore!: drop Node 20',
		'refactor(data): name colours in data.ts and map them in styles.ts'
	])('accepts %s', async (message) => {
		expect((await check(message)).valid).toBe(true);
	});

	it('accepts a body and a Co-Authored-By trailer', async () => {
		const message = [
			'fix(cv): keep the PDF to two pages',
			'',
			'The build fails with a clear message when the CV grows past two pages.',
			'',
			'Co-Authored-By: Someone <someone@example.com>'
		].join('\n');
		expect((await check(message)).valid).toBe(true);
	});

	it.each([
		['has no type', 'Add a pull request template', 'type-empty'],
		['has an unknown type', 'feature: add a thing', 'type-enum'],
		['starts the subject with a capital', 'feat: Add a thing', 'subject-case'],
		['ends the subject with a period', 'fix: stop the leak.', 'subject-full-stop'],
		['has an empty subject', 'fix:', 'subject-empty'],
		['has a header over 72 characters', `feat: ${'x'.repeat(70)}`, 'header-max-length']
	])('rejects a message that %s', async (_why, message, rule) => {
		const result = await check(message);
		expect(result.valid).toBe(false);
		expect(result.errors.map((e) => e.name)).toContain(rule);
	});

	it('lets merge commits and Dependabot titles through, however long', async () => {
		expect((await check('Merge pull request #9 from pakorp/some-branch')).valid).toBe(true);
		const title =
			'build(deps-dev): bump @sveltejs/vite-plugin-svelte from 7.0.0 to 7.0.1 in the npm group';
		expect(title.length).toBeGreaterThan(72);
		expect((await check(title)).valid).toBe(true);
		expect((await check('ci(deps): bump the actions group with 3 updates')).valid).toBe(true);
	});
});
