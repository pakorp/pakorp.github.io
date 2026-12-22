<!--
Title: imperative mood, about 50 characters, e.g. "Add a PR template" (https://cbea.ms/git-commit/).
Delete any comment you have dealt with. Small, focused pull requests are easier to review and revert.
-->

## What

<!-- What changes and why: the problem or goal, not a narration of the diff. Link an issue with "Closes #123" if there is one. -->

## Look

<!-- The look of the site does not change unless that is the point of the PR.
No visible change: write "No visual change."
Visible change: attach before/after screenshots of /, /projects and /certs at 1440 px and 390 px, and say what is intended. -->

## Checks

- [ ] `npm run verify` passes locally (the pre-push hook runs it; CI runs it again)
- [ ] Tests added or updated for new behaviour, or "no new behaviour" is true
- [ ] No new axe violation, and new interactive UI works with a keyboard
- [ ] README, SECURITY.md or code comments updated if setup or behaviour changed
- [ ] Nothing added that should not be public: secrets, personal data, third-party assets without a licence

## Notes for review

<!-- Decisions you want confirmed, risks, follow-ups, anything left out on purpose. -->

Merging to `main` deploys to GitHub Pages and vilde.dev (vilde.dev can lag by up to an hour).
