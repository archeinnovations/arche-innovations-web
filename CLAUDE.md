@AGENTS.md

# Claude-specific notes
- Use `gh api` (REST) for pull requests and merges; GraphQL may be blocked in this environment.
- Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code.
- The local `npm run build` can fail in the sandbox because Google Fonts cannot be fetched; run `npx tsc --noEmit` and rely on the Vercel preview.
