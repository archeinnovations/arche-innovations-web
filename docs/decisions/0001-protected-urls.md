# 0001. Protected URLs

- **Status:** accepted
- **Date proposed:** 2026-12-01
- **Proposed by:** Claude, from the 2026-11-30 discussion between the founder, ChatGPT and Claude
- **Accepted by:** Founder (explicit acceptance on 2026-12-01)
- **Date accepted:** 2026-12-01

## Context
The page `/projects/lattice-spheres` is printed on QR codes and signs. Other pages are linked from outside the site.

## Decision
Keep every route in `docs/ROUTES.md` working. Preserve `/projects/lattice-spheres` directly. Add a tested redirect only if a URL ever changes.

## Consequences
Every pull request that touches pages, navigation or configuration confirms the protected routes still work.
