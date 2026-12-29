# 003 - Fix missed diagonal wins

Branch: `fix/diagonal-win` (created from local `master`)

## Bug

`VictoryService` checked only one group of 4 cells on each diagonal, even when the diagonal was longer. 36 of the 96 possible diagonal winning moves were not detected. For example, pieces at (0,0) (1,1) (2,2) (3,3) did not count when the last one was placed at (1,1).

## Fix

Keep the whole diagonal and check every group of 4 cells along it.

## Steps

- [x] Add tests in `victory.service.spec.ts` and confirm they fail
- [x] Fix `victory.service.ts`
- [x] Run the tests (9 pass), build and play a game in the browser
- [ ] Commit and merge into local `master` (waiting for approval)
- [ ] Push (waiting for approval)

## Note

`deploy.yml` still targets `main`, so merging this does not publish the site. The workflow is fixed in plan 004.
