# Archē Innovations website

Source code for [Archē Innovations](https://www.archeinnovations.net/), a faith-rooted open innovation studio sharing practical projects and offering 3D printing and 3D scanning services.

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
- [`AGENTS.md`](AGENTS.md) and [`CLAUDE.md`](CLAUDE.md) — development guidance.

## Contributions and deployment

The website is hosted on Vercel. Read [AGENTS.md](AGENTS.md) before contributing, including the conventions for protected URLs, AI-enhanced imagery, public information safety and review. Submit changes on a separate branch, check validation and preview deployment results, and leave merges to `main` to the founder.

This repository is public. Do not commit credentials, private personal information or unpublished organizational strategy.
