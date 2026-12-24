# 4. Check the live site, and let it say what it runs

- Status: accepted
- Date: 2026-12-24
- Builds on: [0001](0001-repository-process-scope.md), whose checks all stop at the build

## Context

CI proves that a build is good. It does not prove that vilde.dev serves it: the cluster pulls the image on
its own schedule, and a stuck rollout or a changed ingress would go unnoticed. The live site did not say
which commit it ran either, so that had to be guessed from timestamps.

## Decision

- CI builds carry their commit SHA as SvelteKit's version name, public at `/_app/version.json`. The
  repository is public, so the SHA reveals nothing new.
- `scripts/check-live.mjs` compares the live site with the repository: every page in the sitemap loads, the
  headers equal `deploy/security-headers.conf`, and the live commit is the tip of `main` or less than two
  hours behind it.
- `.github/workflows/live-check.yml` runs it daily. It reports only and is not a required check, because the
  homelab being down must not block a merge.

## Consequences

- "Is it live yet?" has an exact answer without cluster access.
- A homelab outage at the time of the run turns it red. That is intended.
- It is a daily check, not monitoring: a problem can go unseen for up to a day.
