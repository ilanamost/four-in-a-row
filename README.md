# four-in-a-row

A two-player Four in a Row game built with Angular 22.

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
