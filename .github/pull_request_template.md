<!--
Title: a Conventional Commit, `type(scope): subject`, e.g. `docs: add a pull request template`.
Lower-case subject, no full stop, 72 characters at most. CI checks it, and because the PR is
squash-merged it becomes the commit on main. Small, focused pull requests are easier to review and revert.
Delete any comment you have dealt with.
-->

## What

<!-- What changes and why: the problem or goal, not a narration of the diff. This text becomes the body of the squash commit. -->

## Look

<!-- The look of the site does not change unless that is the point of the PR.
No visible change: write "No visual change."
Visible change: attach before/after screenshots of /, /projects and /certs at 1440 px and 390 px, and say what is intended. -->

## Checks

- [ ] `npm run verify` passes locally (the pre-push hook runs it; CI runs it again)
- [ ] Tests added or updated for new behaviour, or "no new behaviour" is true
- [ ] No new axe violation, and new interactive UI works with a keyboard
- [ ] A new page is in the page lists of the e2e tests and `scripts/lighthouse.mjs` (`src/routes.spec.ts` names any that is missing)
- [ ] README, SECURITY.md or code comments updated if setup or behaviour changed
- [ ] Nothing added that should not be public: secrets, personal data, third-party assets without a licence

## Notes for review

<!-- Decisions you want confirmed, risks, follow-ups, anything left out on purpose. -->

Merging to `main` deploys to GitHub Pages and vilde.dev (vilde.dev can lag by up to an hour).
