// Lighthouse gate: serves build/ with `vite preview`, audits each page in headless Chromium
// (Playwright's copy, so CI needs nothing extra) and fails if a category drops below its floor.
// Usage: npm run build && npm run lighthouse    (set LH_REPORT_DIR to also save the HTML reports)
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';

const PORT = 4198;
const PAGES = ['/', '/projects', '/certs', '/cv', '/how-its-run'];
// Floors, not goals: set a little under what the site scores now so network noise on a CI runner
// doesn't fail a build, but a real regression (an unoptimised image, a blocking script) does.
// Performance is the noisiest category, so it has the most slack.
const FLOORS = { performance: 0.8, accessibility: 0.9, 'best-practices': 0.9, seo: 0.9 };

// A server already on the port would answer waitForServer() while our own `vite preview` exits on
// --strictPort, and the audit would score whatever build that old server holds.
const taken = await fetch(`http://localhost:${PORT}/`).then(
	() => true,
	() => false
);
if (taken) {
	console.error(`Port ${PORT} is already in use (a leftover vite preview?). Stop it and rerun.`);
	process.exit(1);
}

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], {
	stdio: 'ignore',
	// Its own process group: killing just `npx` would leave vite preview running.
	detached: true
});
const stop = () => {
	try {
		process.kill(-server.pid);
	} catch {
		/* already gone */
	}
};
process.on('exit', stop);

async function waitForServer() {
	for (let i = 0; i < 50; i++) {
		try {
			if ((await fetch(`http://localhost:${PORT}/`)).ok) return;
		} catch {
			/* not up yet */
		}
		await new Promise((r) => setTimeout(r, 200));
	}
	throw new Error('vite preview did not start');
}

let failed = false;
const chrome = await launch({
	chromePath: chromium.executablePath(),
	chromeFlags: ['--headless=new', '--no-sandbox']
});
try {
	await waitForServer();
	for (const path of PAGES) {
		const result = await lighthouse(`http://localhost:${PORT}${path}`, {
			port: chrome.port,
			output: 'html',
			logLevel: 'error',
			onlyCategories: Object.keys(FLOORS)
		});
		const scores = Object.entries(result.lhr.categories).map(([id, c]) => [id, c.score ?? 0]);
		const line = scores.map(([id, s]) => `${id} ${Math.round(s * 100)}`).join(' · ');
		const bad = scores.filter(([id, s]) => s < FLOORS[id]);
		console.log(`${bad.length ? '✗' : '✓'} ${path.padEnd(10)} ${line}`);
		for (const [id, s] of bad) {
			failed = true;
			console.log(`    ${id} ${Math.round(s * 100)} is below the floor of ${FLOORS[id] * 100}`);
			for (const a of Object.values(result.lhr.audits))
				if (result.lhr.categories[id].auditRefs.some((r) => r.id === a.id && r.weight > 0))
					if (a.score !== null && a.score < 0.9) console.log(`      - ${a.title}`);
		}
		if (process.env.LH_REPORT_DIR) {
			mkdirSync(process.env.LH_REPORT_DIR, { recursive: true });
			const name = path === '/' ? 'home' : path.slice(1);
			writeFileSync(`${process.env.LH_REPORT_DIR}/${name}.html`, result.report);
		}
	}
} finally {
	await chrome.kill();
	stop();
}
process.exit(failed ? 1 : 0);
