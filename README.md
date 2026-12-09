# Shiwank Sharma — Portfolio

Angular portfolio site for **Shiwank Sharma** (Full Stack Engineer).

Live (GitHub Pages, after enabling): https://shivank4687.github.io/my-portfolio/

## Requirements

- Node.js 20+ (22 recommended)
- npm

## Local development

```bash
npm install
npm start
```

App runs at http://localhost:4200/

## Build

```bash
# Local / generic production build
npm run build

# GitHub Pages build (matches CI)
npm run build -- --configuration=production --base-href=/my-portfolio/
```

Output: `dist/my-portfolio/browser`

## Tests

```bash
npm test
```

## Deploy to GitHub Pages

This repo includes `.github/workflows/deploy-github-pages.yml`. On every push to `main` it:

1. Runs `npm ci` and builds with `--base-href=/my-portfolio/`
2. Copies `index.html` → `404.html` (SPA fallback)
3. Adds `.nojekyll`
4. Deploys via GitHub Actions Pages

**You must enable Pages in the repository settings:**

1. Repo **Settings → Pages**
2. **Source:** GitHub Actions
3. Merge/push to `main` (or run the workflow manually)

Canonical OG/sitemap URLs point at `https://shivank4687.github.io/my-portfolio/`.

## Content

Site copy lives in a single module:

`src/app/data/portfolio.content.ts`

Update that file when the resume or project list changes.

## Contact form

The contact page posts to Formspree (`formspree.io`). Confirm the form endpoint still matches your Formspree account after deploy.
