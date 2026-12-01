@AGENTS.md
# Archē Innovations Website

## Project Overview
Faith-rooted open innovation studio website built with Next.js, TypeScript, and Tailwind CSS.

## Brand
- Primary color: Red (red-800 / #991b1b)
- Background: Black
- Text: White / zinc shades
- Font: System default (no custom fonts yet)
- Logo: ἀρχή with χ in crimson

## Stack
- Next.js 15+ with App Router
- TypeScript
- Tailwind CSS
- Deployed on Vercel

## Current Pages
- / (home) — app/page.tsx
- /projects/ebo-mini-track — app/projects/ebo-mini-track/page.tsx
- /projects/lattice-spheres — app/projects/lattice-spheres/page.tsx (school project; photos and print timelapse; QR code points here)
- /services/3d-printing — app/services/3d-printing/page.tsx (STL quote tool; rates and printers in lib/printing/config.ts)
- /services/3d-scanning — app/services/3d-scanning/page.tsx (scan and scan-to-CAD quote request, no published prices)

## Images in /public
- ebo-mini-track-hero.png — project infographic
- mochi.png — Shiba Inu puppy photo
- lattice-spheres-plate.jpg, lattice-spheres-closeup.jpg, lattice-spheres-poster.jpg, lattice-spheres-timelapse.mp4, lattice-spheres-render-ball.webp, lattice-spheres-render-process.webp — lattice spheres school project (renderings are illustrations)

## Style Guidelines
- Black backgrounds, crimson accents, zinc grays
- Rounded cards (rounded-2xl)
- No external UI libraries — pure Tailwind only