import { existsSync } from 'node:fs';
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
