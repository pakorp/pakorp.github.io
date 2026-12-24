// Turns coverage/coverage-summary.json (from `npm run test:coverage`) into a Markdown table for the
// CI job summary. Reports only; nothing here can fail a build (docs/adr/0003-quality-standards.md).
// Usage: node scripts/coverage-summary.mjs >> "$GITHUB_STEP_SUMMARY"
import { readFileSync } from 'node:fs';

const summary = JSON.parse(readFileSync('coverage/coverage-summary.json', 'utf8'));
const { total, ...files } = summary;
const pct = (m) => `${m.pct}%`;
const shortName = (path) => path.slice(path.indexOf('/src/') + 1);

const rows = Object.entries(files)
	.sort(([, a], [, b]) => a.lines.pct - b.lines.pct)
	.map(([path, f]) => `| \`${shortName(path)}\` | ${pct(f.lines)} | ${pct(f.branches)} |`);

console.log(`### Unit-test coverage (reported, not enforced)

Unit tests only: components that the Playwright end-to-end tests exercise show low numbers here.

| | Statements | Branches | Functions | Lines |
| --- | --- | --- | --- | --- |
| **All files** | ${pct(total.statements)} | ${pct(total.branches)} | ${pct(total.functions)} | ${pct(total.lines)} |

<details><summary>Per file, lowest line coverage first</summary>

| File | Lines | Branches |
| --- | --- | --- |
${rows.join('\n')}

</details>`);
