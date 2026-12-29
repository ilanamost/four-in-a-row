---
name: deployToGitHubPages
description: Deploy this Angular 8 app to GitHub Pages with GitHub Actions
argument-hint: Repository name for the base href (default: four-in-a-row)
---
Help me deploy this Angular application to GitHub Pages.

## Project facts

- Angular 8 app built with the Angular CLI. Do not upgrade Angular.
- Config is in `angular.json`. There is no Vite.
- The default branch is `master`.
- Build output is `dist/four-in-a-row`.
- Run the build through `npm run build`. The script passes `--openssl-legacy-provider` to Node, so it needs Node 17 or newer. Use Node 24 in CI.
- The app defines no routes, so no hash routing or `404.html` fallback is needed.

## Steps

1. **Base href**: Build with `npm run build -- --prod --base-href /four-in-a-row/`, replacing `four-in-a-row` if the repository has a different name. Leave `<base href="/">` in `src/index.html` unchanged so local development keeps working.
2. **Asset paths**: Make sure images and fonts are referenced by relative paths (for example `./assets/...` in `src/styles.scss`), never paths starting with `/`.
3. **GitHub Actions workflow**: Create or update `.github/workflows/deploy.yml` so that it:
   - runs on push to `master` and on `workflow_dispatch`
   - grants `contents: read`, `pages: write` and `id-token: write`
   - uses Node 24 with the npm cache, then runs `npm ci`
   - runs the build command from step 1
   - uploads `dist/four-in-a-row` with `actions/upload-pages-artifact`
   - deploys with `actions/deploy-pages` in the `github-pages` environment
4. **Repository setting**: Remind me to set Settings > Pages > Source to "GitHub Actions".
5. **README**: Add a link to the live site, `https://<owner>.github.io/four-in-a-row/`.

Run the production build locally and fix any errors that would block deployment. Check that `dist/four-in-a-row/index.html` contains the expected base href.
