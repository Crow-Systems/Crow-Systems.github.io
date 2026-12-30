# Tasks

## 1. Establish the direction umbrella
- [x] 1.1 Record the FEB-2026+ reframe, chained offer, silent quota, optional-email rule, CEO/CTO framing, and worktree partition in `proposal.md` and `design.md`.
- [x] 1.2 Set `skip_specs: true` on this umbrella (no behavior delta here).
- [x] 1.3 Verify `openspec validate --changes` passes with this change present (14 passed, 0 failed).

## 2. Hand off the three executable changes
- [x] 2.1 Create worktree `wt-proposal-offer-contract` from the base commit and run `/opsx-apply proposal-offer-contract` there (4/4 tasks complete, commit `4c7a3eb`).
- [x] 2.2 Create worktree `wt-proposal-legal-wording` from the base commit and run `/opsx-apply proposal-legal-wording` there (5/5 tasks complete, commit `81c5df1`; owns only `pages.privacy.*`, `pages.terms.*`, `pages.404.*`).
- [x] 2.3 Create worktree `wt-company-site-messaging` from the base commit and run `/opsx-apply company-site-messaging` there (9/9 tasks complete, commit `9212829`; owns all remaining locale keys and Astro renderers).

## 3. Integrate
- [x] 3.1 Merge the three worktrees into the integration branch; zero conflicts, key ownership preserved, no locale reordering.
- [x] 3.2 Run the full verification gate: `bunx astro check` (0 errors, 0 warnings, 1 pre-existing hint), `bunx vitest run` (52/52), affected `bunx playwright test --project=chromium` (29 passed, 3 skipped, 5 backend-dependent happy paths blocked without live API per `docs/how-to/run-tests.md`), `openspec validate --changes` (14/14).
- [x] 3.3 Read through `en.json` + `es.json`: 0 veto hits for "< 2 days"/"< 2 dias", "3 gratis"/"3 free", "dos duenos que venden", or founder-sales framing; email optional wording consistent across site and legal; Carlos Rabago as CEO and Christian Camacho as CTO mentioned subtly.
