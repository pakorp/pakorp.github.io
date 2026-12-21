import type { PersonalInfo } from '#lib/data/data.ts';

type Cert = PersonalInfo['certificationsPage'][number];

/** `null` means no filter on that field. */
export interface CertFilter {
	topic: string | null;
	year: string | null;
}

/** Topics in first-seen order, so the data decides how they are listed. */
export const topicsOf = (certs: Pick<Cert, 'topics'>[]) => [
	...new Set(certs.flatMap((c) => c.topics))
];

/** Years, newest first. */
export const yearsOf = (certs: Pick<Cert, 'date'>[]) =>
	[...new Set(certs.map((c) => c.date))].sort().reverse();

export const filterCerts = <T extends Pick<Cert, 'topics' | 'date'>>(
	certs: T[],
	{ topic, year }: CertFilter
): T[] =>
	certs.filter(
		(c) => (topic === null || c.topics.includes(topic)) && (year === null || c.date === year)
	);
