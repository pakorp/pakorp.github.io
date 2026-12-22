import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// The community files GitHub and OpenSSF Scorecard look for, and that package.json agrees with LICENSE.
const root = process.cwd();
const read = (file: string) => readFileSync(join(root, file), 'utf8');

describe('licence and security policy', () => {
	it('has a LICENSE that matches package.json', () => {
		expect(existsSync(join(root, 'LICENSE'))).toBe(true);
		expect(read('LICENSE')).toMatch(/^MIT License\n/);
		expect(JSON.parse(read('package.json')).license).toBe('MIT');
	});

	it('has a SECURITY.md that says how to report a vulnerability', () => {
		const policy = read('SECURITY.md');
		expect(policy).toMatch(/^# Security policy/);
		expect(policy).toMatch(/[\w.+-]+@[\w.-]+\.\w+/); // a contact address
		expect(policy).toContain('security/advisories/new'); // GitHub's private reporting form
	});

	it('links both from the README', () => {
		const readme = read('README.md');
		expect(readme).toContain('(LICENSE)');
		expect(readme).toContain('(SECURITY.md)');
	});
});

describe('pull request template', () => {
	it('asks for what, look, checks and notes, and for the verify run', () => {
		const template = read('.github/pull_request_template.md');
		for (const heading of ['## What', '## Look', '## Checks', '## Notes for review']) {
			expect(template).toContain(heading);
		}
		expect(template).toContain('npm run verify');
	});
});
