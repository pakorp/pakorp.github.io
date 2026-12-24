// Checks the site as visitors get it: vilde.dev serves every page, sends the security headers in
// deploy/security-headers.conf, and runs the commit main is at (within MAX_HOURS of a merge). The
// commit is in /_app/version.json, put there by vite.config.ts. Needs the full history of main.
// Run daily by .github/workflows/live-check.yml. Usage: node scripts/check-live.mjs [origin]
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { configuredHeaders, headerProblems, rollout } from '#lib/liveCheck.ts';
import { SITE_URL } from '#lib/site.ts';

const origin = process.argv[2] ?? SITE_URL;
// ArgoCD image-updater looks for a new image up to an hour apart, after a CI run of a few minutes.
const MAX_HOURS = 2;
const expected = configuredHeaders(readFileSync('deploy/security-headers.conf', 'utf8'));
let failed = false;
const report = (ok, text) => {
	if (!ok) failed = true;
	console.log(`${ok ? '✓' : '✗'} ${text}`);
};

/** One retry, so a dropped connection is not reported as an outage. */
async function get(path) {
	const load = () => fetch(origin + path, { signal: AbortSignal.timeout(10_000) });
	return load().catch(load);
}

async function checkPage(path, status) {
	try {
		const res = await get(path);
		const problems = headerProblems(expected, res.headers);
		if (res.status !== status) problems.unshift(`status ${res.status}, expected ${status}`);
		if (/\d/.test(res.headers.get('server') ?? '')) problems.push('Server header shows a version');
		report(problems.length === 0, `${path} ${problems.join('; ') || `${status}, headers match`}`);
	} catch (e) {
		report(false, `${path} could not be loaded: ${e.cause?.message ?? e.message}`);
	}
}

/** Dates of the commits on main after `version`, oldest first; null if it is not on main. */
function commitsAfter(version) {
	if (!/^[0-9a-f]{40}$/.test(version)) return null;
	const git = (...args) => spawnSync('git', args, { encoding: 'utf8' });
	if (git('merge-base', '--is-ancestor', version, 'origin/main').status !== 0) return null;
	const log = git('log', '--reverse', '--format=%cI', `${version}..origin/main`);
	return log.stdout.split('\n').filter(Boolean);
}

async function checkRollout() {
	try {
		const { version } = await (await get('/_app/version.json')).json();
		const { ok, text } = rollout(version, commitsAfter(version), Date.now(), MAX_HOURS);
		report(ok, text);
	} catch (e) {
		report(false, `/_app/version.json could not be read: ${e.cause?.message ?? e.message}`);
	}
}

async function sitemapPaths() {
	try {
		const xml = await (await get('/sitemap.xml')).text();
		return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
	} catch {
		return [];
	}
}

console.log(origin);
const pages = await sitemapPaths();
report(pages.length > 0, `/sitemap.xml lists ${pages.length} pages`);
await Promise.all([
	checkRollout(),
	...new Set(['/', ...pages]).values().map((p) => checkPage(p, 200)),
	checkPage('/og-image.png', 200),
	checkPage('/no-such-page', 404)
]);
process.exitCode = failed ? 1 : 0;
