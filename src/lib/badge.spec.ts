import { describe, expect, it } from 'vitest';
import { badgeSrc, isOk, MAX_BADGE_CHARS, parseBadge } from './badge.ts';

// Trimmed copies of what badges.vilde.dev/api/badge returns.
const svg = (left: string, right: string) => `<svg>
<text id="titleText" x="100">portfolio</text>
<text id="leftText" x="475" text-anchor="middle" letter-spacing="-2">${left}</text>
<text id="rightText" x="1035" text-anchor="middle">${right}</text>
<text id="revisionText" display="none"></text></svg>`;

describe('parseBadge', () => {
	it('reads health and sync', () => {
		expect(parseBadge(svg('Healthy', 'Synced'))).toEqual({ health: 'Healthy', sync: 'Synced' });
	});

	it('reads an app that is not found', () => {
		expect(parseBadge(svg('Not Found', ''))).toEqual({ health: 'Not Found', sync: '' });
	});

	it('refuses a response too big to be a badge', () => {
		const padded = svg('Healthy', 'Synced') + ' '.repeat(MAX_BADGE_CHARS);
		expect(parseBadge(padded)).toBeNull();
	});

	it('returns null for anything that is not a badge', () => {
		expect(parseBadge('<html>502 Bad Gateway</html>')).toBeNull();
		expect(parseBadge('')).toBeNull();
	});
});

describe('isOk', () => {
	it('needs healthy and synced', () => {
		expect(isOk({ health: 'Healthy', sync: 'Synced' })).toBe(true);
		expect(isOk({ health: 'Healthy', sync: 'OutOfSync' })).toBe(false);
		expect(isOk({ health: 'Progressing', sync: 'Synced' })).toBe(false);
		expect(isOk({ health: 'Not Found', sync: '' })).toBe(false);
	});
});

describe('badgeSrc', () => {
	it('is a data URL that round-trips the SVG', () => {
		const s = svg('Healthy', 'Synced');
		const src = badgeSrc(s);
		expect(src.startsWith('data:image/svg+xml')).toBe(true);
		expect(decodeURIComponent(src.slice(src.indexOf(',') + 1))).toBe(s);
	});
});
