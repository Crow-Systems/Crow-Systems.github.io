# Tasks

## 1. Contract
- [x] 1.1 Write `proposal.md`, `design.md`, and `specs/site-messaging/spec.md` for post-build positioning, company voice with subtle CEO/CTO, email-conditional proposal hook, silent quota, and no "< 2 days" deadline.
- [x] 1.2 Run `openspec validate --changes` and confirm this change passes.

## 2. Site copy (worktree `wt-company-site-messaging`)
- [x] 2.1 Rewrite hero, stats, how-it-works strip, and CTA in `pages.index.*` (en then es) around the post-build lifecycle and proposal-by-email hook; remove "< 2 days" and "3 gratis". Verify `bunx vitest run` parity.
- [x] 2.2 Rewrite `pages.consulting.*` (heading, description, steps, FAQ, audioSuccess, consultSuccess, security) to match `proposal-offer-contract`: analysis always, proposal by email when email present, no numeric deadline, 1-hour receipt acknowledgment only. Verify parity.
- [x] 2.3 Rewrite `pages.services.*`, `pages.about.*`, `pages.contact.*`, `nav.*`, `footer.*`, `common.*`, and `services.*` (en then es) to drop founder-sales framing, present the company with Carlos (CEO) and Christian (CTO) subtly, and align with post-build value. Verify parity.
- [x] 2.4 Update SEO titles/descriptions and `pages.flyer.*` / `pages.poweredBy.*` where they contradict the new offer; keep falsifiable claims only.
- [x] 2.5 Run veto grep over owned keys for "< 2 days", "< 2 dias", "3 gratis", "3 free", "dos duenos que venden", "two owners who build"; verify 0 hits in visible strings.

## 3. Verification
- [x] 3.1 Run `bunx astro check`, `bunx vitest run`, affected `bunx playwright test --project=chromium`, and `openspec validate --changes`.
- [x] 3.2 Confirm no edit touched `pages.privacy.*`, `pages.terms.*`, or `pages.404.*`, and no locale key order changed.
