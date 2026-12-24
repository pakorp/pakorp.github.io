# 3. Quality standards: what done means

- Status: accepted
- Date: 2026-12-24
- Builds on: [0001](0001-repository-process-scope.md), which fixed which practices apply and left out the rest

## Context

ADR 0001 says which process the repository carries. It does not say what a change has to satisfy before it
is finished, so "done" depended on my memory of what earlier pull requests did. A review of the code
(2026-12-24) found the gaps that follow from that: a failed-test screenshot committed by accident, a lint
override for components that no longer exist, a Lighthouse gate that could audit a stale build, jobs
without timeouts, no page for an unknown URL, nothing that fails on a browser-level error, and a README
that disagreed with `package.json` about the Node version. Each was small. Together they show that the
rules were in my head and the checks only covered some of them.

## Decision

A change is done when all of these hold, and each is checked by a machine wherever one can check it:

1. **`npm run verify` passes**: type check, lint and formatting, unit tests, end-to-end tests (including
   axe accessibility and a zero-browser-errors test over every page) and Lighthouse floors. The pre-push
   hook and CI's `verify` job run the same command.
2. **New behaviour has a test.** Logic goes in `src/lib/` with a unit test (`*.spec.ts`); anything a visitor
   sees or does gets an end-to-end test; a bug fix starts with a test that fails. The pull request
   template asks for this, and a reviewer of one (me, later) can see from the diff whether it was done.
3. **Content lives in `src/lib/data/data.ts`.** Components hold layout, not copy, and `data.spec.ts`
   checks the data: files exist, years and URLs are well formed, labels are not blank.
4. **The look changes only on purpose.** A pull request that touches pages or styles carries before and
   after screenshots of `/`, `/projects` and `/certs` at 1440 px and 390 px, or says "No visual change".
5. **A new page is wired in everywhere.** Its route must appear in the end-to-end page, axe,
   browser-error and link-preview tests and in the Lighthouse list (`src/routes.spec.ts` fails
   otherwise); the sitemap picks it up from the route files by itself.
6. **Failure is visible and harmless.** An unknown URL gets an error page that leads back; live data
   (the cluster badges) that cannot be read is left out rather than shown broken; a CI job that hangs is
   stopped by its timeout.
7. **The documentation agrees with the code.** Where a README statement can be compared with a file (the
   Node version against `engines`), a test compares them.

Two further checks report without gating, like CodeQL and Scorecard in ADR 0001:

- **Unit-test coverage** (`npm run test:coverage`) is written to the CI job summary and kept as an
  artifact for a week. It counts unit tests only, so components that the end-to-end tests exercise show as
  untested, and a threshold would push towards tests written to move a number. It is there to show where
  nothing has been looked at. **Revisit when** a regression slips through an area it showed as bare, twice.
- **A weekly `npm audit`** and a check of the registry signatures
  (`.github/workflows/audit.yml`) cover what Dependabot alerts and dependency review do not: whatever
  `main` installs today. A high or critical advisory turns the run red.

**Review cadence.** The "Not adopted" table of ADR 0001 is re-read every three months, and the date goes
in that record's `Last reviewed` line. The same weekly workflow fails when that date is more than 100 days
old, since GitHub Issues are off and a red scheduled run is the reminder I will actually see.

## Consequences

- Most of the list is already enforced by an existing check; this record names the rule so that a missing
  check can be recognised as a gap rather than a choice.
- A new page costs five one-line additions (four e2e lists and Lighthouse). A test says which, which is
  the point.
- The coverage number will look low next to a project that tests only with unit tests. It is
  deliberately not a headline figure.
- The review reminder only works while the scheduled run is read. A red run that nobody opens is no
  reminder, and I should say so here if that turns out to be true.
