import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { personalInfo } from './data.ts';

// Every file the data points at must exist under static/, or the site renders a broken image
// or a 404 link. Paths are served from the site root, so "/certs/a.pdf" is "static/certs/a.pdf".
const { homelabProject, koodAchievement, experience, education, certificationsPage, projectsPage } =
	personalInfo;

const paths = [
	homelabProject.image.src,
	koodAchievement.image.src,
	...experience.map((e) => e.logo),
	...education.map((e) => e.background),
	...certificationsPage.flatMap((c) => [c.imageUrl, c.pdfUrl]),
	...projectsPage.map((p) => p.imageUrl)
].filter((path): path is string => path !== undefined);

describe('personalInfo asset paths', () => {
	it('lists some paths to check', () => {
		expect(paths.length).toBeGreaterThan(10);
	});

	it.each(paths)('%s exists under static/', (path) => {
		expect(path.startsWith('/')).toBe(true);
		expect(existsSync(join(process.cwd(), 'static', path))).toBe(true);
	});
});

// The certificates page keys its cards by PDF path, so two certificates can't share one.
describe('certificationsPage', () => {
	it('has a unique PDF path per certificate', () => {
		const pdfs = certificationsPage.map((c) => c.pdfUrl);
		expect(new Set(pdfs).size).toBe(pdfs.length);
	});
});

// The PDF is not in static/: `npm run build` renders the /cv page to it (scripts/make-cv.mjs).
describe('cvUrl', () => {
	it('is a root-relative PDF path', () => {
		expect(personalInfo.basic.cvUrl).toMatch(/^\/[\w-]+\.pdf$/);
	});
});

// The certificates page filters on `date` and `topics`, so a malformed value would silently drop a
// card from the year chips or invent an empty topic chip.
describe('certificationsPage entries', () => {
	it.each(certificationsPage.map((c) => [c.name, c] as const))('%s is well formed', (_, c) => {
		expect(c.date).toMatch(/^\d{4}$/);
		expect(Number(c.date)).toBeLessThanOrEqual(new Date().getFullYear());
		expect(c.topics.length).toBeGreaterThan(0);
		expect(c.tags.length).toBeGreaterThan(0);
		for (const label of [c.name, c.issuer, c.description, ...c.topics, ...c.tags]) {
			expect(label.trim(), 'a blank or space-padded label').toBe(label);
			expect(label).not.toBe('');
		}
		expect(new Set(c.topics).size).toBe(c.topics.length);
	});

	it('has a unique name per certificate', () => {
		const names = certificationsPage.map((c) => c.name);
		expect(new Set(names).size).toBe(names.length);
	});

	it('lists each certificate in the CV text once, if at all', () => {
		const { certifications } = personalInfo;
		expect(new Set(certifications).size).toBe(certifications.length);
		for (const line of certifications) expect(line.trim()).not.toBe('');
	});
});

// Links in the data are opened in a new tab or fetched by the page: plain http would be mixed
// content on an https site, and a bare path would resolve against the wrong origin.
describe('external URLs', () => {
	const { basic, homelabProject, projectsPage } = personalInfo;
	const urls = [
		homelabProject.liveStatus?.badgeBase,
		homelabProject.liveStatus?.dashboard.url,
		...projectsPage.flatMap((p) => [p.liveUrl, p.githubUrl])
	].filter((u): u is string => u !== undefined);

	it('lists some URLs to check', () => {
		expect(urls.length).toBeGreaterThan(3);
	});

	it.each(urls)('%s is a valid https URL', (url) => {
		expect(new URL(url).protocol).toBe('https:');
	});

	// Components add the scheme themselves: https://{github}, https://{linkedin}.
	it.each([basic.github, basic.linkedin])('%s has no scheme', (host) => {
		expect(host).toMatch(/^[\w-]+(\.[\w-]+)+\/\S*$/);
		expect(host).not.toMatch(/^https?:/);
	});

	it('has a plausible email address', () => {
		expect(basic.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
	});
});

// The "How this site is run" page links to files of this repository on GitHub. A renamed or deleted
// file would leave a dead link on a page whose whole point is that the claims can be checked.
describe('howItsRun', () => {
	const { howItsRun } = personalInfo;
	const hrefs = howItsRun.panels.flatMap((p) => p.items.flatMap((i) => (i.href ? [i.href] : [])));
	const repoFiles = hrefs
		.filter((h) => h.startsWith('https://github.com/pakorp/pakorp.github.io/blob/main/'))
		.map((h) => h.replace('https://github.com/pakorp/pakorp.github.io/blob/main/', ''));

	it('has a pipeline and panels with content', () => {
		expect(howItsRun.pipeline.length).toBeGreaterThanOrEqual(3);
		for (const panel of howItsRun.panels) expect(panel.items.length).toBeGreaterThan(0);
	});

	it.each(hrefs)('%s is an https URL', (href) => {
		expect(new URL(href).protocol).toBe('https:');
	});

	it.each(repoFiles)('%s exists in the repository', (path) => {
		expect(existsSync(join(process.cwd(), path))).toBe(true);
	});

	it('links every architecture decision record', () => {
		const adrs = readdirSync(join(process.cwd(), 'docs', 'adr')).filter((f) =>
			/^\d{4}-.*\.md$/.test(f)
		);
		expect(adrs.length).toBeGreaterThan(0);
		for (const adr of adrs) expect(repoFiles, `no link to ${adr}`).toContain(`docs/adr/${adr}`);
	});
});
