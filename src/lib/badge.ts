// The cluster's badge service (badges.vilde.dev) only serves ArgoCD badges as SVG. They carry the
// health and sync status as text, so the page reads them from the SVG it already downloads.

export interface BadgeStatus {
	/** ArgoCD health, e.g. "Healthy", "Progressing", "Degraded"; "Not Found" for an unknown app. */
	health: string;
	/** ArgoCD sync, e.g. "Synced", "OutOfSync"; empty for an unknown app. */
	sync: string;
}

/** A real badge is about 27 KB. Anything far bigger is not one, so it is never parsed or shown. */
export const MAX_BADGE_CHARS = 100_000;

const text = (svg: string, id: string) =>
	svg.match(new RegExp(`<text[^>]*\\bid="${id}"[^>]*>([^<]*)</text>`))?.[1]?.trim() ?? '';

/** Reads the status out of a badge SVG, or null if the text isn't a badge at all. */
export function parseBadge(svg: string): BadgeStatus | null {
	if (svg.length > MAX_BADGE_CHARS || !svg.includes('id="leftText"')) return null;
	return { health: text(svg, 'leftText'), sync: text(svg, 'rightText') };
}

/** Whether the app is up and matches git. */
export const isOk = (s: BadgeStatus) => s.health === 'Healthy' && s.sync === 'Synced';

/** The badge as an <img> source. data: is already allowed by the CSP's img-src. */
export const badgeSrc = (svg: string) =>
	`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
