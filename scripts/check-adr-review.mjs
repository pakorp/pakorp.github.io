// Fails when ADR 0001's "Last reviewed" date is more than MAX_DAYS old, so the quarterly re-read of
// its "Not adopted" table cannot be forgotten (docs/adr/0003-quality-standards.md). Run weekly by
// .github/workflows/audit.yml. Usage: node scripts/check-adr-review.mjs [today as YYYY-MM-DD]
import { readFileSync } from 'node:fs';

const MAX_DAYS = 100;
const text = readFileSync('docs/adr/0001-repository-process-scope.md', 'utf8');
const reviewed = text.match(/^- Last reviewed: (\d{4}-\d{2}-\d{2})/m)?.[1];
if (!reviewed) {
	console.error(
		'docs/adr/0001-repository-process-scope.md has no "- Last reviewed: YYYY-MM-DD" line'
	);
	process.exit(1);
}

const today = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const days = Math.floor((Date.parse(today) - Date.parse(reviewed)) / 86_400_000);
if (Number.isNaN(days) || days > MAX_DAYS) {
	console.error(
		`ADR 0001 was last reviewed on ${reviewed} (${days} days ago, limit ${MAX_DAYS}). ` +
			'Re-read its "Not adopted" table, then update the date.'
	);
	process.exit(1);
}
console.log(`ADR 0001 last reviewed ${reviewed} (${days} days ago, limit ${MAX_DAYS})`);
