# four-in-a-row

A two-player Four in a Row game built with Angular 22.

**[Play it online](https://ilanamost.github.io/four-in-a-row/)**

## How to play

Red and blue take turns dropping a checker into a column. The first to line up four in a row, horizontally, vertically or diagonally, wins 5 points. If the board fills up first, the game is a tie. Scores carry over between games until the page is reloaded.

## Requirements

Node 22.22.3+, 24.15+ or 26.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm start` | Run the dev server at `http://localhost:4200/` |
| `npm run build` | Production build into `dist/four-in-a-row/browser` |
| `npm test` | Run the unit tests (Vitest) |
| `npm run lint` | Run ESLint |

## Deployment

Pushing to `master` builds the app and publishes it to GitHub Pages with [the deploy workflow](.github/workflows/deploy.yml). In the repository settings, Pages > Source must be set to "GitHub Actions".
