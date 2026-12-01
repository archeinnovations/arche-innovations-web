<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Archē Innovations website

Tool-neutral instructions for every AI assistant (Claude, ChatGPT, others) working in this **public** repository. `CLAUDE.md` only points here. Do not edit inside the Next.js block above; add to the sections below.

## Project
Faith-rooted open innovation studio website: Next.js (App Router), TypeScript, Tailwind CSS, deployed on Vercel. Pure Tailwind, no external UI libraries.

- **Brand:** primary red (red-800 / #991b1b), black background, white and zinc text, rounded cards (`rounded-2xl`). Logo: ἀρχή with the χ in crimson. Tagline: "Small beginnings. Real solutions."
- **Fonts:** body text is Arial/Helvetica (`app/globals.css`); Geist is loaded in `app/layout.tsx` via `next/font`.
- **Canonical site URL:** `https://www.archeinnovations.net` (the apex domain currently has a certificate problem).
- **Pages:** see `docs/ROUTES.md`. Service pricing and printers are in `lib/printing/config.ts`.
- **Images in `/public`:**
  - `ebo-mini-track-hero.png` (project infographic), `mochi.png` (Shiba Inu puppy photo)
  - `garage-door-bench-test.jpg`, `garage-door-home-app.png` (garage door sensor bench test)
  - `airless-batch-production.webp`, `airless-finished-balls.webp`: real project photos
  - `airless-timelapse-{orange,blue}.mp4` (+ `-poster.jpg`): silent timelapses
  - `airless-concept-hero.webp`, `airless-concept-workflow.webp`: AI-enhanced illustrations, must stay marked with the ✦ badge and the "✦ Enhanced with AI" note on the page

## Authority
- The founder (Cliff) approves decisions and **merges to `main`**. Assistants never merge, never change the mission or brand, and never disclose private information.
- `main` is protected by a ruleset (pull request required, no force pushes, no deletion).
- No deploying, contacting partners, registering names, or claiming licenses or permissions without explicit founder approval.

## Workflow
- Short-lived branches from `main`, named `claude/<topic>` or `chatgpt/<topic>`. No `develop` branch.
- Open a pull request using the template in `.github/`. State which assistant wrote it. Another assistant reviews the exact commit where practical; if new commits are pushed, the review must be repeated.
- Assistants' commits may appear under the founder's GitHub account, so **provenance lives in the branch name and the PR body ("Assistant:" line)**, not in the author field.
- **Do not add `Co-Authored-By` trailers or use another author identity in this repo.** The Vercel Hobby plan can block preview deployments for non-owner authors. Commits use `Arche Innovations <admin@archeinnovations.net>`.
- Run `npm run lint` and `npm run build`, and say exactly what was and wasn't run. Check the Vercel preview. Don't claim validation that wasn't done.
- Keep changes small and reversible. Look at what exists before adding anything.

## Protected URLs
Every public URL in `docs/ROUTES.md` must keep working. In particular `/projects/lattice-spheres` is printed on QR codes and signs: keep it directly. Add a tested redirect only if a URL ever changes.

## Honesty
- Label statements as planned, proposed, reported, measured or verified.
- No invented metrics, partners, endorsements, facilities, test results or license permissions. Estimates are labeled as estimates. Attribution for third-party models stays accurate; permissions that are not confirmed are not claimed.
- Actual photos and videos are shown as such. AI-enhanced images carry the ✦ badge and the page note.
- Public service pages mention only the family business: no employer or outside affiliation.

## Public-repo safety
This repository is public. Never commit credentials or keys, private strategy or planning documents, personal information, employer information, or names or photos of children without the founder's explicit approval.
