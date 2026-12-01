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
- /projects/garage-door-sensor — app/projects/garage-door-sensor/page.tsx (bench-test writeup)
- /projects/lattice-spheres — app/projects/lattice-spheres/page.tsx (Elijah's Bouncy Ball Project, subtitle Airless Ball Manufacturing; URL kept so the printed QR code keeps working; content from the Arche_Airless_Handoff zip)
- /services/3d-printing — app/services/3d-printing/page.tsx (STL quote tool; rates and printers in lib/printing/config.ts)
- /services/3d-scanning — app/services/3d-scanning/page.tsx (scan and scan-to-CAD quote request, no published prices)

## Images in /public
- ebo-mini-track-hero.png — project infographic
- mochi.png — Shiba Inu puppy photo
- garage-door-bench-test.jpg, garage-door-home-app.png — garage door sensor bench test
- airless-batch-production.webp, airless-finished-balls.webp — real project photos; airless-timelapse-{orange,blue}.mp4 (+ -poster.jpg) — silent timelapses; airless-concept-hero.webp, airless-concept-workflow.webp — AI-enhanced illustrations (must stay marked with the ✦ badge and the "✦ Enhanced with AI" note at the bottom of the page)

## Style Guidelines
- Black backgrounds, crimson accents, zinc grays
- Rounded cards (rounded-2xl)
- No external UI libraries — pure Tailwind only