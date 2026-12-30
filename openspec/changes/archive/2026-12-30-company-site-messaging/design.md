# Design

## Context

See `proposal.md` Why, `post-build-direction/design.md` for shared decisions, and `proposal-offer-contract/specs/aidlc-offer/spec.md` for the offer contract. Current copy in `src/locales/{en,es}.json` centers on "Manda un audio, recibe alcance y precio", "Duenos que construyen, precio por escrito", "2 Duenos", "Escuchamos / Escribimos / Construimos", "3 gratis", "< 1 hr", "< 2 dias", and "los dos duenos... la persona que construye responde". Legal copy is owned separately by `proposal-legal-wording`. Form fields, validation, endpoints, and Umami event names stay unchanged.

## Goals / Non-Goals

**Goals:**
- Reposition the site around what happens after the niche app exists: scale, deployment, payments, context ownership, and real people responsible for implementation without runaround.
- Make the written proposal by email the funnel hook, consistent with optional email and unconditional analysis.
- Present Crow Systems as a company with Carlos (CEO) and Christian (CTO) mentioned subtly.
- Remove sales-SLA and explicit-quota framing ("< 2 days", "3 gratis", "two owners who sell/build").
- Keep en/es parity, falsifiable SEO, and existing CTAs pointing to `/consultoria` and `/en/consulting`.

**Non-Goals:**
- No legal copy (`pages.privacy.*`, `pages.terms.*`, `pages.404.*`) and no form, validation, API, or analytics changes.
- No new routes, pricing numbers, invented stats, testimonials, or guarantees.
- No AI SEO content implementation from the PDF; that is a separate future effort.

## Decisions

- **Post-build eje, not a new product pitch.** The site acknowledges that building the niche app is now easy and centers the promise on what comes after. Rejected: adding a "we also build apps" line (sells the commodity again).
- **Company voice, subtle roles.** Replace owner/vendor framing with company language; Carlos = CEO and Christian = CTO appear subtly (e.g., about page / attribution), never as the headline argument. Rejected: "two owners who build answer your call" from current copy.
- **Conditional email wording.** Copy states the written proposal is sent by email when an email is provided, and that every request is analyzed regardless; no penalty framing. Rejected: making email sound required or silently ignoring the no-email case.
- **Silent quota and no "< 2 days".** No visible copy announces 3 free/month or a 2-day proposal deadline. "1 business hour" remains as receipt acknowledgment only (FAQ, post-submit confirmation). Rejected: keeping the old offer block.
- **Locales-only with strict key ownership.** All strings live in `en.json` + `es.json`; touch Astro only if structure forces it. Never reorder keys or edit `pages.privacy.*`, `pages.terms.*`, `pages.404.*` so `wt-proposal-legal-wording` merges cleanly.
- **Gate every line:** plain words, no AI tells, no contrast reveals, no negation lists, falsifiable claims only, one intention per section, full offer stated at most once per page.

## Risks / Trade-offs

- [Risk] Two worktrees editing `en.json`/`es.json` -> Mitigation: disjoint key ownership (see `post-build-direction/proposal.md`), no reordering, `vitest run src/locales/index.test.ts` after merge.
- [Risk] Copy promises email proposal while form allows no email -> Mitigation: exact conditional wording mirroring `proposal-offer-contract`, cross-checked against `proposal-legal-wording`.
- [Risk] Removing founder voice makes copy generic -> Mitigation: keep plain, concrete post-build mechanics (deploy, payments, context ownership, real people responsible) as the swap-test anchor.

## Verification

- `bunx astro check`
- `bunx vitest run` (parity)
- affected `bunx playwright test --project=chromium`
- `openspec validate --changes`
- grep for vetoed strings: "< 2 days", "< 2 dias", "3 gratis", "3 free", "dos duenos que venden" in visible locale strings.
