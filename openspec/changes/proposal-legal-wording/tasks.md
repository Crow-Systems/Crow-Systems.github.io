# Tasks

## 1. Contract
- [x] 1.1 Write `proposal.md`, `design.md`, and `specs/proposal-legal/spec.md` for proposal-by-email legal disclosure, optional-email analysis, and silent fair-use review.
- [ ] 1.2 Run `openspec validate --changes` and confirm this change passes.

## 2. Legal copy (worktree `wt-proposal-legal-wording`)
- [ ] 2.1 Update `pages.privacy.*` in `src/locales/en.json` and mirror in `src/locales/es.json`: analysis always, email-conditional proposal delivery, no-email path, silent fair-use review, no numeric quota. Verify `bunx vitest run` parity passes.
- [ ] 2.2 Update `pages.terms.*` in `src/locales/en.json` and mirror in `src/locales/es.json`: proposal-by-email as non-contractual invitation to incremental work, email-conditional delivery, silent fair-use review. Verify `bunx vitest run` parity passes.
- [ ] 2.3 Run `bunx astro check` and `openspec validate --changes`; verify only `pages.privacy.*`, `pages.terms.*`, `pages.404.*` keys changed.
