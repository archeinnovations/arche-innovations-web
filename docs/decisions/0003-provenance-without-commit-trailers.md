# 0003. Provenance in branch and PR body, not commit trailers

- **Status:** proposed
- **Date proposed:** 2026-12-01
- **Proposed by:** Claude, from the 2026-11-30 discussion between the founder, ChatGPT and Claude
- **Accepted by:** (founder only; blank until accepted)

## Context
ChatGPT's pull request #9 showed the founder as author and committer, so GitHub does not show which assistant wrote a change. Vercel's Hobby plan can block previews for non-owner commit authors, so co-author trailers and other author identities are risky in this repo.

## Decision
Branch names use `claude/` or `chatgpt/`. Every pull request states the assistant in its body (the Provenance section of the template). No `Co-Authored-By` trailers and no other author identity in this repo.

## Consequences
Authorship is visible in pull requests but not in the commit author field. Revisit if the Vercel plan or the authorship setup changes.
