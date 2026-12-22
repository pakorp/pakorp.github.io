// Conventional Commits (https://www.conventionalcommits.org/en/v1.0.0/): `type(scope): subject`.
// Checked in three places: the commit-msg hook (.githooks/commit-msg), the PR title check
// (.github/workflows/pr-title.yml, because a squash merge makes the PR title the commit on main),
// and src/commitlint.spec.ts, which pins down what the rules accept and reject.
export default {
	extends: ['@commitlint/config-conventional'],
	rules: {
		// A short subject reads well in `git log`; GitHub adds " (#123)" when it squash-merges.
		'header-max-length': [2, 'always', 72]
	},
	ignores: [
		// Dependabot's titles ("build(deps): bump x from 1 to 2 in the npm group") can run long and
		// are generated, not written; its commit-message prefixes in dependabot.yml make them valid.
		(message) => /^(build|ci)\(deps(-dev)?\): bump /.test(message)
	]
};
