import { describe, expect, it } from 'vitest';
import { filterCerts, topicsOf, yearsOf } from './certFilter.ts';
import { personalInfo } from './data/data.ts';

const certs = [
	{ date: '2024', topics: ['Go'] },
	{ date: '2025', topics: ['DevOps'] },
	{ date: '2025', topics: ['Go', 'JavaScript'] }
];

describe('certificate filter', () => {
	it('lists topics once, in data order, and years newest first', () => {
		expect(topicsOf(certs)).toEqual(['Go', 'DevOps', 'JavaScript']);
		expect(yearsOf(certs)).toEqual(['2025', '2024']);
	});

	it('returns everything without a filter', () => {
		expect(filterCerts(certs, { topic: null, year: null })).toEqual(certs);
	});

	it('filters by topic, including certificates with several', () => {
		expect(filterCerts(certs, { topic: 'Go', year: null })).toEqual([certs[0], certs[2]]);
	});

	it('combines topic and year', () => {
		expect(filterCerts(certs, { topic: 'Go', year: '2025' })).toEqual([certs[2]]);
		expect(filterCerts(certs, { topic: 'DevOps', year: '2024' })).toEqual([]);
	});

	it('every real certificate has a topic, so none is unreachable from the filter', () => {
		for (const c of personalInfo.certificationsPage) expect(c.topics.length).toBeGreaterThan(0);
	});
});
