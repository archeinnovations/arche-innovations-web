# 0003. Provenance in branch and PR body, not commit trailers

- **Status:** accepted
- **Date proposed:** 2026-12-01
- **Proposed by:** Claude, from the 2026-11-30 discussion between the founder, ChatGPT and Claude
- **Accepted by:** Founder (explicit acceptance on 2026-12-01)
- **Date accepted:** 2026-12-01

## Context
ChatGPT's pull request #9 showed the founder as author and committer, so GitHub does not show which assistant wrote a change. That owner-authored preview passed on Vercel, which shows the workflow works. It does not show that co-author trailers or other author identities fail. Vercel's Hobby plan has been reported to block previews for non-owner authors, but that is untested here.

## Decision
Branch names use `claude/` or `chatgpt/`. Every pull request states the assistant in its body (the Provenance section of the template). As a conservative convention, no `Co-Authored-By` trailers and no other author identity in this repo until the restriction is tested.

## Consequences
Authorship is visible in pull requests but not in the commit author field. Revisit after a test, or if the Vercel plan or the authorship setup changes.
