# 001 - Update dependencies and the deployment prompt

Branch: `chore/update-dependencies` (created from `master`)

## Decision

Angular stays on 8. Every other dependency moves to the newest version that works with it.

## Steps

- [x] Update Angular to the last 8.x patch releases
- [x] TypeScript 3.5, RxJS 6.6, tslib 1.14, zone.js 0.9 (limits set by Angular 8)
- [x] Bootstrap 4.6 (Bootstrap 5 causes CSS minifier warnings in this toolchain)
- [x] Newest compatible test and lint tools
- [x] Make it run on current Node: OpenSSL flag in npm scripts, `source-map` and `websocket-driver` overrides, Karma middleware
- [x] Rewrite the deployment prompt for this project
- [x] Update README
- [ ] Commit on the branch (waiting for approval)

## Not done

- `.github/workflows/deploy.yml` still targets `main`, uploads `dist` and sets no base href
- The e2e test was not run, and expects a title the app does not show
- Lint reports style errors in the existing source
- The branch is not pushed
