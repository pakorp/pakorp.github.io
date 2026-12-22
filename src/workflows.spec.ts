import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// A tag like @v7 can be moved to other code after the fact; a commit SHA can't. Every action a
// workflow uses is pinned to a full SHA (with the release in a trailing comment), and Dependabot's
// github-actions entry bumps the pin and the comment together.
// https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions
const dir = join(process.cwd(), '.github', 'workflows');
const workflows = readdirSync(dir).filter((f) => /\.ya?ml$/.test(f));

describe('GitHub Actions workflows', () => {
	it('exist', () => {
		expect(workflows.length).toBeGreaterThan(0);
	});

	it.each(workflows)('%s pins every action to a commit SHA', (file) => {
		const text = readFileSync(join(dir, file), 'utf8');
		const uses = [...text.matchAll(/^\s*(?:-\s*)?uses:\s*(\S+)(.*)$/gm)].map((m) => ({
			ref: m[1],
			rest: m[2]
		}));
		expect(uses.length).toBeGreaterThan(0);
		for (const { ref, rest } of uses) {
			if (ref.startsWith('./')) continue; // an action in this repository
			expect(ref, `${ref} is not pinned to a 40-character commit SHA`).toMatch(
				/^[\w.-]+\/[\w./-]+@[0-9a-f]{40}$/
			);
			expect(rest, `${ref} has no "# vX.Y.Z" comment naming the release`).toMatch(/#\s*v\d/);
		}
	});

	it('keeps the pins up to date through Dependabot', () => {
		const dependabot = readFileSync(join(process.cwd(), '.github', 'dependabot.yml'), 'utf8');
		expect(dependabot).toMatch(/package-ecosystem:\s*github-actions/);
	});

	it('checks PR titles against the rules on the base branch, not the pull request', () => {
		const text = readFileSync(join(dir, 'pr-title.yml'), 'utf8');
		expect(text).toContain('ref: ${{ github.event.pull_request.base.sha }}');
		// the title reaches the script through the environment, never as part of the script text
		expect(text).not.toMatch(/run:.*\$\{\{\s*github\.event\.pull_request\.title/);
	});

	it('holds back major bumps of typescript and @types/node', () => {
		const dependabot = readFileSync(join(process.cwd(), '.github', 'dependabot.yml'), 'utf8');
		for (const name of ['typescript', "'@types/node'"]) {
			expect(dependabot).toMatch(
				new RegExp(
					`dependency-name:\\s*${name}\\s+update-types:\\s*\\['version-update:semver-major'\\]`
				)
			);
		}
	});
});
