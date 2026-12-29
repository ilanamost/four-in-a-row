# 002 - Apply the suggested security fixes

Branch: `chore/security-fixes` (created from `origin/master`)

## Constraints

- Angular stays on 8
- No commit or push without approval

## Steps

- [x] Compare the 27 former Dependabot branches with the current lockfile
- [x] Add `overrides` for vulnerable packages that have a fix in the same major version
- [x] Verify builds, a game in the browser, the test runner, the dev server and a fresh install
- [x] Commit and merge into local `master`
- [ ] Push (waiting for approval)

## Result

`npm audit` went from 87 issues (4 critical) to 71 (1 critical: `tar`).

## Not fixed

- Angular packages: fixes need an Angular upgrade
- Other remaining issues have no fix within the same major version
