---
name: deployToGitHubPages
description: Deploy this Angular app to GitHub Pages with GitHub Actions
argument-hint: Repository name for the base href (default: four-in-a-row)
---
Help me deploy this Angular application to GitHub Pages.

## Project facts

- Angular 22 app (standalone components, signals, zoneless) built with the Angular CLI. There is no Vite config.
- Config is in `angular.json`.
- The default branch is `master`.
- Build output is `dist/four-in-a-row/browser`.
- Node 22.22.3+, 24.15+ or 26 is required. Use Node 24 in CI.
- The app has no router, so no hash routing or `404.html` fallback is needed.

## Steps

1. **Base href**: Build with `npm run build -- --base-href /four-in-a-row/`, replacing `four-in-a-row` if the repository has a different name. Leave `<base href="/">` in `src/index.html` unchanged so local development keeps working.
2. **Asset paths**: Reference images and fonts by relative paths (for example `./assets/...` in `src/styles.scss`), never paths starting with `/`. Files that must be copied unchanged go in `public/`.
3. **GitHub Actions workflow**: Create or update `.github/workflows/deploy.yml` so that it:
   - runs on push to `master` and on `workflow_dispatch`
   - grants `contents: read`, `pages: write` and `id-token: write`
   - uses Node 24 with the npm cache, then runs `npm ci`
   - runs the build command from step 1
   - uploads `dist/four-in-a-row/browser` with `actions/upload-pages-artifact`
   - deploys with `actions/deploy-pages` in the `github-pages` environment
4. **Repository setting**: Remind me to set Settings > Pages > Source to "GitHub Actions".
5. **README**: Add a link to the live site, `https://<owner>.github.io/four-in-a-row/`.

Run `npm test` and the production build locally and fix any errors that would block deployment. Check that `dist/four-in-a-row/browser/index.html` contains the expected base href.
