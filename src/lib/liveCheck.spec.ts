import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { configuredHeaders, headerProblems, rollout } from './liveCheck.ts';

const conf = readFileSync(join(process.cwd(), 'deploy', 'security-headers.conf'), 'utf8');

describe('configuredHeaders', () => {
	it('reads every add_header line of the real nginx file', () => {
		const headers = configuredHeaders(conf);
		expect(headers).toHaveLength((conf.match(/^add_header/gm) ?? []).length);
		expect(headers).toContainEqual(['X-Frame-Options', 'DENY']);
	});
});

describe('headerProblems', () => {
	const expected = configuredHeaders(conf);

	it('finds nothing when every header matches, whatever the case of its name', () => {
		const sent = new Headers(expected.map(([n, v]) => [n.toLowerCase(), v]));
		expect(headerProblems(expected, sent)).toEqual([]);
	});

	it('names a missing header and a changed one', () => {
		const sent = new Headers(expected);
		sent.delete('X-Frame-Options');
		sent.set('Referrer-Policy', 'unsafe-url');
		expect(headerProblems(expected, sent)).toEqual([
			'X-Frame-Options is missing',
			'Referrer-Policy is "unsafe-url", expected "strict-origin-when-cross-origin"'
		]);
	});
});

describe('rollout', () => {
	const now = Date.parse('2026-12-24T12:00:00Z');
	const sha = '56f174c0000000000000000000000000000000000';

	it('passes at the tip of main', () => {
		expect(rollout(sha, [], now, 2)).toEqual({
			ok: true,
			text: 'live at 56f174c, the tip of main'
		});
	});

	it('allows a normal rollout delay, judged by the oldest waiting commit', () => {
		expect(rollout(sha, ['2026-12-24T11:00:00Z'], now, 2).ok).toBe(true);
		const stuck = rollout(sha, ['2026-12-24T09:00:00Z', '2026-12-24T11:59:00Z'], now, 2);
		expect(stuck.ok).toBe(false);
		expect(stuck.text).toContain('2 commit(s) behind main for 3.0 h');
	});

	it('fails when the live version is not a commit on main', () => {
		expect(rollout('1798127577875', null, now, 2).ok).toBe(false);
	});
});
