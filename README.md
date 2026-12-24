# Cesare Mencarini — Engineering Portfolio

A personal portfolio built with [Astro](https://astro.build/) and deployed to GitHub Pages.

**Live site:** https://cesarwee33.github.io

## Run locally

Requirements: Node.js >=22.23.4 and npm >=9.6.5.

```bash
npm install
npm run dev
```

Open the local address printed by Astro (normally http://localhost:4321).

## Build

```bash
npm run build
npm run preview
```

## Deployment

Every push to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`. It builds the static site and deploys the `dist/` directory to GitHub Pages.

In repository settings, ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

## Updating content

- Edit project content in `src/data/projects.ts`.
- Edit the landing page in `src/pages/index.astro`.
- Edit global styles in `src/styles/global.css`.
- Add project photography under `public/images/` and reference it from the relevant page when available.

## Notes

Project descriptions are based on the repositories and project details available during the initial portfolio build. Experimental outcomes are stated conservatively. Add photographs, a CV PDF and any approved public project links before treating the site as a final application portfolio.