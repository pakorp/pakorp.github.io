// Prints the built /cv page to the PDF that the "Download CV" buttons link to
// (personalInfo.basic.cvUrl). Runs after `vite build`, on build/: it serves the folder on a free
// port with a small static server, prints the page in Playwright's Chromium with the print styles,
// and writes the PDF into build/. Needs Chromium (`npx playwright install chromium`).
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { chromium } from '@playwright/test';
import { personalInfo } from '#lib/data/data.ts';

const BUILD = join(process.cwd(), 'build');
const MAX_PAGES = 2;
const TYPES = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css',
	'.js': 'text/javascript',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.webp': 'image/webp',
	'.png': 'image/png',
	'.woff2': 'font/woff2',
	'.woff': 'font/woff'
};

// Pages are prerendered: /cv is cv.html, as nginx's try_files does it.
function fileFor(url) {
	const path = normalize(decodeURIComponent(new URL(url, 'http://x').pathname)).replace(
		/^(\.\.[/\\])+/,
		''
	);
	for (const candidate of [path, `${path}.html`, join(path, 'index.html')]) {
		const file = join(BUILD, candidate);
		if (file.startsWith(BUILD) && existsSync(file) && statSync(file).isFile()) return file;
	}
	return null;
}

const server = createServer((req, res) => {
	const file = fileFor(req.url ?? '/');
	if (!file) return void res.writeHead(404).end();
	res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
	res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

const browser = await chromium.launch();
try {
	const page = await browser.newPage();
	await page.goto(`http://127.0.0.1:${port}/cv`, { waitUntil: 'networkidle' });
	await page.evaluate(() => document.fonts.ready);
	const pdf = await page.pdf({
		format: 'A4',
		margin: { top: '14mm', bottom: '14mm', left: '14mm', right: '14mm' },
		tagged: true,
		outline: true
	});
	// Page objects of the PDF: a CV that has grown past MAX_PAGES should be trimmed, not shipped.
	const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?![s\w])/g) ?? []).length;
	if (pages < 1 || pages > MAX_PAGES) {
		throw new Error(`the CV PDF has ${pages} pages; expected 1 to ${MAX_PAGES}`);
	}
	writeFileSync(join(BUILD, personalInfo.basic.cvUrl), pdf);
	console.log(
		`CV: ${personalInfo.basic.cvUrl} (${pages} pages, ${Math.round(pdf.length / 1024)} KB)`
	);
} finally {
	await browser.close();
	server.close();
}
