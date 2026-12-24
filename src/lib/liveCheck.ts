// The comparisons behind scripts/check-live.mjs: does the live site send the headers this repository
// configures, and does it run the commit that main is at? No imports, so plain Node can load it.

/** The headers nginx is configured to send, from `add_header Name "value" always;` lines. */
export const configuredHeaders = (conf: string): [name: string, value: string][] =>
	[...conf.matchAll(/^\s*add_header\s+(\S+)\s+"([^"]*)"/gm)].map((m) => [m[1], m[2]]);

/** One line per configured header that a response lacks or sends with another value. */
export function headerProblems(
	expected: [name: string, value: string][],
	actual: { get(name: string): string | null }
): string[] {
	return expected.flatMap(([name, value]) => {
		const sent = actual.get(name);
		if (sent === null) return [`${name} is missing`];
		return sent === value ? [] : [`${name} is "${sent}", expected "${value}"`];
	});
}

/**
 * Whether the live site has kept up with main. `waiting` is the commit dates on main that are not
 * live yet, oldest first, or null when the live version is not a commit on main.
 */
export function rollout(
	version: string,
	waiting: string[] | null,
	now: number,
	maxHours: number
): { ok: boolean; text: string } {
	if (waiting === null)
		return { ok: false, text: `the live version "${version}" is not a commit on main` };
	const commit = version.slice(0, 7);
	if (waiting.length === 0) return { ok: true, text: `live at ${commit}, the tip of main` };
	const hours = (now - Date.parse(waiting[0])) / 3_600_000;
	return {
		ok: hours <= maxHours,
		text: `live at ${commit}, ${waiting.length} commit(s) behind main for ${hours.toFixed(1)} h (limit ${maxHours} h)`
	};
}
