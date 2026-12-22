# 2. Pin the Dockerfile base image by digest

- Status: accepted
- Date: 2026-12-23
- Amends: [0001](0001-repository-process-scope.md), which listed this as not adopted

## Context

ADR 0001 left the `nginxinc/nginx-unprivileged:1.29-alpine` tag unpinned, on the grounds that a moving
tag picks up security patches without any work. The first OpenSSF Scorecard run then flagged it
(Pinned-Dependencies, 9 of 10): a tag can be re-pointed at different bytes after the fact, so two builds of
the same commit can differ, and a compromised or mistaken re-tag reaches the site without a review. That is
the same reason the GitHub Actions are pinned to commit SHAs.

## Decision

The base image is pinned by digest, `FROM image:tag@sha256:...`. The tag stays for people reading the file.
Dependabot's `docker` entry proposes each new digest as a pull request (`build(deps): bump ...`), which goes
through the same checks and the same squash merge as any other change, so patches still arrive, but
reviewed and on purpose.

## Consequences

- An image build is repeatable: the digest names the exact image.
- One more weekly Dependabot pull request when nginx publishes a new build of the 1.29 line.
- The Scorecard finding is closed. The remaining Dockerfile-related rows in 0001 (image scanning) stay as
  they are.
