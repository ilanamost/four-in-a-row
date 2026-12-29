# 005 - Center the game over modal

Branch: `fix/center-tie-modal` (created from `chore/angular-22`, which matches `master`)

## Problem

The "It's a tie!" modal is not in the middle of the screen. Measured distance from the center in a production build (negative means left or up):

| Screen | Horizontal | Vertical |
| --- | --- | --- |
| 1920x1080 | -95px | -88px |
| 1280x900 | -31px | -65px |
| 768x1024 | -18px | -88px |
| 390x844 | -20px | -106px |
| 320x568 | -15px | -51px |

## Cause

`modal.component.scss` places the top left corner of the modal at a fixed percentage (`top: 35%`, `left: 40%`), with different percentages in four media queries. The modal's own size is not taken into account, so it is only centered by chance.

The win modal uses the same styles, so it is off center too.

## Fix

In `modal.component.scss`, replace the percentages and the four media queries with:

```scss
.modal-container {
  position: fixed;
  z-index: 10;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: max-content;
  max-width: 90vw;
}
```

`width: max-content` stops the text from wrapping early, and `max-width` keeps the modal inside narrow screens.

## Steps

- [x] Change `modal.component.scss`
- [x] Measure the tie and win modals again at the five screen sizes (target: within 1px of center)
- [x] Take screenshots on desktop and phone
- [x] Run tests, lint and build
- [x] Commit, push and merge

## Question

Should the win modal be centered too? Answered: a.

- a) Yes, both use the same component (recommended)
- b) No, only the tie modal
