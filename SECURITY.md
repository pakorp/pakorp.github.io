# Security policy

## Reporting a vulnerability

Please do not report a security problem in a public pull request. Use GitHub's private
vulnerability reporting: open the **Security** tab of this repository and choose **Report a
vulnerability**, or go straight to
<https://github.com/pakorp/pakorp.github.io/security/advisories/new>. Only I can see the report.

If you cannot use GitHub, email **paul.m.korp@gmail.com** with the subject
"Security: pakorp.github.io". Either way, include:

- what you found and where (a URL, or a file and line in this repository),
- the steps to reproduce it,
- the impact you think it has.

I aim to reply within a week, and to tell you when it is fixed. This is a personal project
maintained by one person, so there is no bug bounty and no service-level promise.

## Scope

In scope:

- the source code in this repository (the SvelteKit site, the build scripts, the CI workflow),
- the deployed site at <https://vilde.dev> and <https://pakorp.github.io>, including its HTTP
  headers and Content-Security-Policy.

The infrastructure behind vilde.dev (a homelab Kubernetes cluster) is not in this repository, but
reports about what the site exposes of it, such as the status badges, are welcome by email too.

Out of scope: denial-of-service and load testing, social engineering, and automated scanner output
with no demonstrated impact.

## Supported versions

Only the latest commit on `main`, which is what is deployed. There are no releases or older
versions to patch.

## What is already in place

- A Content-Security-Policy (set in `vite.config.ts`, and security headers in `deploy/`) that limits
  scripts, styles, images and connections to known origins.
- `main` is protected by a ruleset ([`.github/rulesets/main.json`](.github/rulesets/main.json)):
  changes arrive by pull request and must pass the `verify` check (type check, lint, tests,
  accessibility and performance gates).
- GitHub Actions are pinned to commit SHAs, and Dependabot proposes npm and Actions updates weekly.
- Dependabot alerts and security updates are on, so a known-vulnerable dependency gets an alert and a
  fix pull request.
- Secret scanning with push protection is enabled, and `main` only accepts signed commits.
