# Archē Innovations website

Source code for [Archē Innovations](https://www.archeinnovations.net/), a family innovation studio sharing practical projects and offering additive manufacturing and 3D scanning services.

*Small beginnings. Real solutions.*

## Local development

The site uses Next.js (App Router), React, TypeScript and Tailwind CSS. Dependencies are managed with npm and the committed lockfile.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the local site.

## Validation

```bash
npm run lint
npm run build
```

Use `npm start` to serve a successful production build locally.

## Repository structure

- `app/` — application routes and page components.
- `lib/` — shared application logic and configuration.
- `public/` — static media and assets.
- `AGENTS.md` and `CLAUDE.md` — development guidance.

## Contributions and deployment

The website is hosted on Vercel. Submit changes on a separate branch for review before merging into `main`. Check the pull request's preview deployment and validation results where available.

Preserve existing project URLs, especially `/projects/lattice-spheres`, which is referenced by printed QR codes. Retain project attribution and distinguish actual photographs and measured results from illustrations and estimates.

This repository is public. Do not commit credentials, private personal information or unpublished organizational strategy.
