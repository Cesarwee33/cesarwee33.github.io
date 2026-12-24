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

## Project media

The Fusor gallery lives in `public/images/fusor/`. The Robotics & Embedded Control page retains its original content. For other projects, add a reviewed image to `public/images/projects/` with the matching filename below. The next build automatically replaces its placeholder. The component also recognises .jpg, .png and .jpeg extensions. Update the caption in [ProjectImage](src/components/ProjectImage.astro) if the image shows something different.

| Suggested filename | Image |
| --- | --- |
| `neutron-transport.webp` | One-dimensional and two-dimensional notebook plots |
| `stratux.webp` | Portable receiver and 3D-printed enclosure |
| `flight-data.webp` | Flutter altitude chart during a simulated flight |
| `water-quality.webp` | Water sample form and classification result |
| `radiation-analysis.webp` | Notebook figure with units and source labels |
| `monte-carlo.webp` | Monty Hall results across door counts |
| `telemetry-framework.webp` | CPU load and temperature dashboard |
| `home-automation.webp` | Environmental readings and printer progress |
| `youdrink.webp` | Venue details and reservation confirmation |
| `task-manager.webp` | Task list before and after a restart |
| `scone-interface.webp` | Desktop interface overview |
| `rocket-visualisation.webp` | 3D canvas and data panel |
| `render-studies.webp` | A frame from the lighting study |
| `identity-verification.webp` | Example output with fictitious identities |

For a Stratux route download, add a reviewed `public/tracks/stratux.kml`. Everything under public is downloadable. Check location metadata, identifiers and account information before committing any image or track.

## Editorial structure

The first six items in [projects.ts](src/data/projects.ts) are featured. The next six appear under software and experiments, followed by earlier studies. Preserve existing slugs to keep published links working. Check both the project index and a detail page after changing the template.
