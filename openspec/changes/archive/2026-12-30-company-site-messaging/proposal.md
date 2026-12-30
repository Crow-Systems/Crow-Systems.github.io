# Proposal

## Why

Site copy still sells the commodity part ("we build your tool", "two owners who build answer your call", "scope and price in under 2 days", "3 free") and frames Crow Systems as a small founder sales pitch. By FEB-2026 building the niche app is table stakes; the value is what comes after: scaling, deployment, payments, owning the context, and real people staying responsible until the client implements what they have in mind without runaround. The public voice must reflect a company with Carlos as CEO and Christian as CTO, mentioned subtly, with the written proposal by email as the hook and no sales-SLA framing.

## What Changes

- Rewrite whole-site messaging (en/es) around the post-build lifecycle and the chained offer from `proposal-offer-contract`: voice/text -> analysis always -> written proposal by email when an email is provided -> incremental work with real people responsible.
- Remove the "two owners who build/sell" and "whoever builds answers your call" framing; speak as a company. Mention Carlos (CEO) and Christian (CTO) subtly, without using them as a sales hook.
- Remove "< 2 days" and any advertised "3 free" quota from hero, consulting, services, FAQ, and SEO; keep 1-business-hour acknowledgment as receipt confirmation only.
- Keep email optional in all copy; describe the no-email path neutrally (analysis still happens, no proposal email sent, usable on later contact or linking).
- Keep SEO titles/descriptions falsifiable and aligned with the new offer, with no invented stats or guarantees.
- Owned worktree: `wt-company-site-messaging`; owns all locale keys except `pages.privacy.*`, `pages.terms.*`, `pages.404.*`, plus Astro renderers only if structure changes.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `site-messaging`: Post-build positioning, company voice with subtle CEO/CTO attribution, email-conditional proposal hook, silent quota, removal of "< 2 days" and founder-sales framing, en/es parity, FAQ and SEO alignment.

## Impact

- `src/locales/en.json` and `src/locales/es.json`: `routes`, `anchors`, `common.*`, `nav.*`, `footer.*`, `pages.index.*`, `pages.services.*`, `pages.about.*`, `pages.contact.*`, `pages.consulting.*`, `pages.flyer.*`, `pages.poweredBy.*`, `services.*`.
- Astro renderers only if a structural change is required; words stay in locales.
- Depends on `proposal-offer-contract` for offer wording and `post-build-direction` for shared decisions.
- Verification: `bunx astro check`, `bunx vitest run`, affected `bunx playwright test --project=chromium`, `openspec validate --changes`, en/es read-through.
