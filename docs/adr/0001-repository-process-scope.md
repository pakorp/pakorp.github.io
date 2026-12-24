# 1. How much process this repository carries

- Status: accepted
- Date: 2026-12-23
- Last reviewed: 2026-12-24 (no change to the scope; 0002 and 0003 add to it)

## Context

This is a one-person portfolio site that is also meant to show how I work: which engineering and delivery
practices I know, and that I apply them rather than list them. Process costs time for every change, and
most enterprise practices exist to coordinate several people. Applying all of them to a solo repository
would be theatre, so I wanted a stated finish line instead of an open-ended list.

## Decision

The repository follows these practices, each enforced by a machine (a hook, a CI check or a repository
setting) so that none of them depends on my remembering:

- **Protected `main`**, as code in `.github/rulesets/main.json`: pull requests only, no force-push or
  deletion, signed commits, and the `verify` and `conventional-title` checks must pass.
- **Conventional Commits and squash merges**: one pull request is one commit on `main`, with the PR title as
  its subject. Checked by a `commit-msg` hook and by the `conventional-title` check.
- **Quality gates** in `verify`: type check, lint and formatting, unit tests, end-to-end tests, axe
  accessibility checks and Lighthouse score floors. The same command runs in the pre-push hook and in CI.
- **Supply chain**: every GitHub Action pinned to a commit SHA, Dependabot for npm and Actions with alerts
  and security updates on, dependency review on pull requests, secret scanning with push protection.
- **Security reporting and analysis**: a `SECURITY.md` with GitHub's private vulnerability reporting, CodeQL
  for the site's code and the workflows, and the OpenSSF Scorecard as an outside score.
- **Housekeeping**: a pull request template, an MIT licence for the code, `.editorconfig`, `.gitattributes`,
  and one Node version (`.node-version`) shared by CI and `engines`.

CodeQL, Scorecard and dependency review report but are not required checks. A scanner outage or a new query
should not block a content fix on a site with no users to protect. `verify` and `conventional-title` gate.

## Not adopted, and what would change that

| Practice                                | Why not                                                                                                         | Revisit when                                   |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Required approving reviews, CODEOWNERS  | There is no second person to review, and a self-approval rule only adds a click.                                | Someone else gets write access.                |
| Merge queue                             | It exists to serialise many concurrent merges. There is one author.                                             | Several PRs merge a day.                       |
| Deployment approvers, environments      | The site is static and public; a bad deploy is a revert, not an incident.                                       | The site holds data or secrets.                |
| release-please (changelog, versions)    | Needs a token or GitHub App secret so its PRs trigger the required checks. The site is deployed, not versioned. | I want tagged releases or a changelog.         |
| Digest-pinned Dockerfile base image     | A moving `1.29-alpine` tag gets security patches; pinning needs Dependabot churn for little gain here.          | The image runs anywhere beyond my own cluster. |
| zizmor, container image scanning        | CodeQL already analyses the workflows, and the image is nginx plus static files.                                | Scorecard or CodeQL flags a gap.               |
| Visual-regression snapshots, link check | Useful, but a page I look at in a browser before every merge is a cheaper check.                                | The design stabilises and changes less.        |
| GitHub Issues, Wiki, Projects           | Disabled. Notes live in pull requests, the README and these records.                                            | Someone else needs to report or track work.    |

## Consequences

- A change is one branch, one pull request, and one waiting period for CI (about two minutes); auto-merge
  removes the waiting.
- The repository's score on the Scorecard is public. A low item there is either fixed or recorded in the
  table above with its reason.
- Decisions that change this scope get a new record in this folder instead of an edit to this one.
