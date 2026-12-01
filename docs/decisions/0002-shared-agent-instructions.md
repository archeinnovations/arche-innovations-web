# 0002. `AGENTS.md` is the shared instruction file

- **Status:** accepted
- **Date proposed:** 2026-12-01
- **Proposed by:** Claude, from the 2026-11-30 discussion between the founder, ChatGPT and Claude
- **Accepted by:** Founder (explicit acceptance on 2026-12-01)
- **Date accepted:** 2026-12-01

## Context
Two AI assistants reading different instruction files would drift apart.

## Decision
`AGENTS.md` holds the tool-neutral rules and project facts. `CLAUDE.md` contains `@AGENTS.md` plus only Claude-specific notes. Additions go outside the auto-managed Next.js block.

## Consequences
Brand, stack, page and image notes moved out of `CLAUDE.md` into `AGENTS.md`. Keep both short.
