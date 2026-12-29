# 004 - Upgrade to Angular 22 and fix the vulnerabilities

Branch: `chore/angular-22` (created from `master`, after plan 003 is merged)

## Goal

Move from Angular 8 to the latest Angular (22.3 on 2026-12-29), so that the game has no known vulnerabilities in what it ships, and as few as possible in development tools. The game should look and play the same.

## Why an upgrade is needed

`npm audit` reports 71 issues (1 critical). The Angular packages and most of the old build tools have no fix without new major versions.

## Approach

Create a fresh Angular 22 project and move `src/` into it, instead of running `ng update` through 14 major versions. The app is small (4 components, 2 services, 5 models, no routes).

## Decisions (2026-12-29)

- Modernize the code: standalone components, signals, `@if`/`@for`, no zone.js
- Fix `deploy.yml`, and publish when merged

## Target versions

| Package | Now | Target |
| --- | --- | --- |
| Angular and CLI | 8.2 | 22.3 |
| TypeScript | 3.5 | 6.0 (Angular 22 does not support 7) |
| RxJS | 6.6 | 7.8 |
| Bootstrap | 4.6 | 5.3 |
| Unit tests | Karma, Jasmine | Vitest |
| Lint | TSLint | ESLint (angular-eslint) |
| Node | 17+ | 22.22.3+, 24.15+ or 26 |

## Steps

- [x] Create the branch
- [x] Record the current behaviour (win, tie, reset, scores, drop animation) and take screenshots at desktop and phone widths
- [x] Generate an Angular 22 project and bring over the config, `src/` and assets. Remove `patches/`, `overrides`, the OpenSSL flag, the Karma middleware and `e2e/`
- [x] Modernize the code. The app opens the modal from a `setTimeout` and changes plain fields, so that state must become signals
- [x] Fix the stricter TypeScript errors, move Sass `@import` to `@use`, and check the layout under Bootstrap 5
- [x] Move the `VictoryService` tests to Vitest and add `GameService` tests
- [x] Update `deploy.yml` (branch `master`, Node 24, output `dist/four-in-a-row/browser`, base href), the deployment prompt and the README
- [x] Add explicit parameter and return types to all functions, enforced by ESLint
- [x] Build, test, lint, play in the browser, compare screenshots, run `npm audit`
- [ ] Commit, push and merge (waiting for approval)

## Result

`npm audit` reports 0 vulnerabilities. 15 tests pass. Desktop and phone layouts match the Angular 8 build.

## Risks

- `npm audit` may still report issues in development tools that have no fix yet
- Bootstrap 5 changes some default styles, so small CSS adjustments are likely
