# Tasks

## 1. Establish the direction umbrella
- [x] 1.1 Record the FEB-2026+ reframe, chained offer, silent quota, optional-email rule, CEO/CTO framing, and worktree partition in `proposal.md` and `design.md`.
- [x] 1.2 Set `skip_specs: true` on this umbrella (no behavior delta here).
- [ ] 1.3 Verify `openspec validate --changes` passes with this change present.

## 2. Hand off the three executable changes
- [ ] 2.1 Create worktree `wt-proposal-offer-contract` from the base commit and run `/opsx-apply proposal-offer-contract` there.
- [ ] 2.2 Create worktree `wt-proposal-legal-wording` from the base commit and run `/opsx-apply proposal-legal-wording` there (owns only `pages.privacy.*`, `pages.terms.*`, `pages.404.*`).
- [ ] 2.3 Create worktree `wt-company-site-messaging` from the base commit and run `/opsx-apply company-site-messaging` there (owns all remaining locale keys and Astro renderers).

## 3. Integrate
- [ ] 3.1 Merge the three worktrees into the integration branch; resolve any conflicts by preserving each change's key ownership (never reorder locale files).
- [ ] 3.2 Run the full verification gate: `bunx astro check`, `bunx vitest run`, affected `bunx playwright test --project=chromium`, `openspec validate --changes`.
- [ ] 3.3 Read through `en.json` + `es.json` for: no "< 2 dias" / "< 2 days" in hero or offer, no "3 gratis" advertised, no "dos duenos que venden", email optional wording consistent across site and legal, Carlos CEO / Christian CTO mentioned subtly.
