import { existsSync, readdirSync, readFileSync } from 'node:fs';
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

describe('Node version', () => {
	const root = process.cwd();
	const read = (file: string) => readFileSync(join(root, file), 'utf8');
	const pinned = read('.node-version').trim();

	it('is one major version, shared by CI and the engines range', () => {
		expect(pinned).toMatch(/^\d+$/);
		const minimum = JSON.parse(read('package.json')).engines.node.match(/>=\s*(\d+)\./)?.[1];
		expect(Number(pinned)).toBeGreaterThanOrEqual(Number(minimum));
		expect(read('.github/workflows/ci.yml')).toContain('node-version-file: .node-version');
		// pr-title.yml checks out the base branch, so it cannot read the file from the PR
		expect(read('.github/workflows/pr-title.yml')).toContain(`node-version: ${pinned}`);
	});
});

describe('Architecture decision records', () => {
	const dir = join(process.cwd(), 'docs', 'adr');
	const records = readdirSync(dir).filter((f) => /^\d{4}-.+\.md$/.test(f));

	it('has the scope decision', () => {
		expect(records).toContain('0001-repository-process-scope.md');
	});

	it.each(records)('%s has a status, context, decision and consequences', (file) => {
		const record = readFileSync(join(dir, file), 'utf8');
		expect(record).toMatch(/^- Status: (accepted|superseded)/m);
		for (const heading of ['Context', 'Decision', 'Consequences']) {
			expect(record, `missing "## ${heading}"`).toMatch(new RegExp(`^## ${heading}`, 'm'));
		}
	});
});

describe('Docker base image', () => {
	const read = (file: string) => readFileSync(join(process.cwd(), file), 'utf8');

	it('is pinned by digest, and Dependabot keeps the digest up to date', () => {
		expect(read('Dockerfile')).toMatch(/^FROM \S+@sha256:[0-9a-f]{64}$/m);
		expect(read('.github/dependabot.yml')).toMatch(/package-ecosystem:\s*docker/);
	});
});
