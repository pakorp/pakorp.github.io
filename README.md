# Paul Korp - Portfolio & CV

[![CI](https://github.com/pakorp/pakorp.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/pakorp/pakorp.github.io/actions/workflows/ci.yml) [![CodeQL](https://github.com/pakorp/pakorp.github.io/actions/workflows/codeql.yml/badge.svg)](https://github.com/pakorp/pakorp.github.io/actions/workflows/codeql.yml) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/pakorp/pakorp.github.io/badge)](https://scorecard.dev/viewer/?uri=github.com/pakorp/pakorp.github.io)

Responsive portfolio and CV built with SvelteKit and Tailwind CSS, showcasing my experience as a DevOps enthusiast and full-stack developer, my homelab, projects and certifications.

**Live site:** [vilde.dev](https://vilde.dev) (canonical, served from my homelab cluster) · mirror at [pakorp.github.io](https://pakorp.github.io)

## Tech stack

- SvelteKit (Svelte 5) with `adapter-static`; every page is prerendered
- TypeScript, Tailwind CSS
- Content lives in one typed data file: `src/lib/data/data.ts`
- `/how-its-run` explains the delivery pipeline and links the practices to the files behind them

## Development

Needs Node 22.18+ (SvelteKit 3); CI and the image use Node 24.

```sh
npm ci
npm run dev        # dev server (the "Download CV" links 404 here: the PDF is made by `npm run build`)
npm run check      # svelte-check
npm run lint       # prettier + eslint
npm run test:unit  # vitest (browser tests need: npx playwright install chromium)
npm run test:coverage # unit tests with a coverage report in coverage/ (reported in CI, never enforced)
npm run build      # static site in build/, plus the CV PDF (needs: npx playwright install chromium)
npm run preview    # serves SvelteKit's output, not build/: no CV PDF here (e2e checks build/ instead)
npm run lighthouse # Lighthouse scores of the built site (run `npm run build` first); fails below the floors in scripts/lighthouse.mjs
npm run verify     # everything CI's verify job runs
```

`npm ci` (via `prepare`) points git at `.githooks/`, so `git push` runs `npm run verify` first, the same checks as CI. Skip it once with `git push --no-verify`.

## Deployment

Every pull request into `main` runs the `verify` job of `.github/workflows/ci.yml` (nothing is published). Every push to `main` runs it too: a `verify` job (type check, lint, unit tests, e2e tests including axe accessibility checks, Lighthouse score floors, build), then, only if it passes:

- `pages` deploys that `build/` to GitHub Pages with GitHub's Pages actions (repo setting: Pages source = GitHub Actions). No branch holds build output.
- `image` copies that same verified `build/` into an unprivileged nginx image (`Dockerfile`, `deploy/`) and pushes it to GHCR. ArgoCD in the homelab cluster rolls it out to vilde.dev within about an hour. To build the image locally, run `npm run build` first.

## Branch rules

`main` is protected by a GitHub ruleset, kept as code in [`.github/rulesets/main.json`](.github/rulesets/main.json): no deleting it or force-pushing to it, only signed commits, and every change arrives by pull request whose `verify` check (the CI job above, run on each PR) and `conventional-title` check (below) have passed. Reviews are not required, since this is a one-person repository; the check is the gate. A repository admin can still merge a PR without waiting for the check, as an escape hatch, but cannot push straight to `main`.

To apply or update it: `gh api repos/pakorp/pakorp.github.io/rulesets --method POST --input .github/rulesets/main.json` (or `PUT .../rulesets/<id>` to change an existing one), or import the file under Settings → Rules → Rulesets.

Pull requests start from [`.github/pull_request_template.md`](.github/pull_request_template.md): what and why, whether the look changes (with before/after screenshots if it does), a short checklist, and notes for review.

Every GitHub Action in the workflow is pinned to a full commit SHA rather than a tag, with the release in a trailing comment; Dependabot keeps the pins current and `src/workflows.spec.ts` fails if an unpinned action appears ([security hardening for GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions)).

Practices followed here, with their sources: [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow) (branch, PR, merge), [rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) for branch protection, and [How to Write a Git Commit Message](https://cbea.ms/git-commit/) for commits.

### Security checks and scope

Five more workflows report without gating merges: [CodeQL](.github/workflows/codeql.yml) (static analysis of the site and the workflows), [dependency review](.github/workflows/dependency-review.yml) (known-vulnerable dependencies a pull request would add), a weekly [`npm audit`](.github/workflows/audit.yml) of what `main` installs, a daily [check of the live site](.github/workflows/live-check.yml) (pages, security headers and which commit it runs; `node scripts/check-live.mjs` does the same by hand), and the [OpenSSF Scorecard](.github/workflows/scorecard.yml) behind the badge above. Which practices are applied, which are left out and why is recorded in [docs/adr/0001-repository-process-scope.md](docs/adr/0001-repository-process-scope.md); what "done" means for a change (tests, the look, error handling, a new page's wiring) is in [docs/adr/0003-quality-standards.md](docs/adr/0003-quality-standards.md).

### Commits and merging

Commits follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): `type(scope): subject`, with a type of `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` or `revert`, a lower-case subject without a full stop, and a header of at most 72 characters. The rules are in [`commitlint.config.js`](commitlint.config.js) and are checked in three places:

- locally, by the `commit-msg` hook in `.githooks/` (installed by `npm ci`; skip once with `git commit --no-verify`);
- in CI, on the pull request title (`.github/workflows/pr-title.yml`, the `conventional-title` check), because
- pull requests are **squash-merged** (the only merge method the repository allows): the PR title becomes the one commit on `main`, and the PR description its body. One PR is one commit, and `git log` on `main` reads as a changelog. Auto-merge is on (`gh pr merge --auto --squash` merges once the required checks pass) and merged branches are deleted automatically.

History before this convention was adopted is not rewritten. Dependabot's titles are made valid with a `build`/`ci` prefix in `.github/dependabot.yml`.

## License and security

The **source code** (the SvelteKit and Tailwind site, build scripts, tests and workflows) is under the [MIT License](LICENSE).

That does **not** cover the personal content in this repository, which stays all rights reserved: the text in `src/lib/data/data.ts` (summary, experience, education and the rest of my CV), the certificates and diplomas in `static/certs/`, my own images and screenshots in `static/img/`, and the employer and school logos there, which are trademarks of their owners. If you use this site as a template, replace all of that with your own.

To report a security problem, see [SECURITY.md](SECURITY.md).

---

_Top graduate of kood/Jõhvi Batch 4 | DevOps Enthusiast | Based in Tallinn, Estonia_
