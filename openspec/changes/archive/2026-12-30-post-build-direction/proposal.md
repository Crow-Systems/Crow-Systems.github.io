# Proposal

## Why

By FEB-2026 any team can build the niche app a business needs; building it is no longer the differentiator. The value Crow Systems sells is what comes after: scaling, deployment, payments, owning the context, and real people staying responsible until the client implements what they have in mind without runaround. Current site copy still centers on "we build your tool" and "two owners who build answer your call", which now sells the commodity part and frames the company as a small vendor pitch rather than a company with a CEO (Carlos) and a CTO (Christian).

## What Changes

- Reframe the whole public story around the post-build lifecycle, keeping the existing voice intake and written proposal as the entry point (chained offer, not a new product).
- Move the written proposal by email to the center of the funnel as the hook, with the email field remaining optional: the API analyzes every request with or without email; the proposal is delivered by email only when an email was provided, and used later if the person contacts us or we link the request to a future client.
- Keep the 3-free-per-month quota hidden until reached (silent quota, per `api-silent-quota`); do not advertise it in visible copy.
- Replace the "two owners who build/sell" framing with a company framing; mention Carlos (CEO) and Christian (CTO) subtly, never as a sales hook.
- Drop the "< 2 days" promise from the hero and main offer; keep the 1-business-hour acknowledgment only in FAQ/legal/post-submit confirmation.
- Reflect the email-proposal behavior, optional-email analysis, audio handling, and silent quota in Privacy Policy and Terms of Service (en/es).
- Split execution into three independent OpenSpec changes, each assigned to its own worktree so agents can work in parallel without colliding on `src/locales/{en,es}.json`.

## Capabilities

### New Capabilities

- None. This is an umbrella/direction change: it declares no spec deltas (`skip_specs: true`). All behavior changes live in the three child changes below.

### Modified Capabilities

- None (spec deltas are owned by `proposal-offer-contract`, `proposal-legal-wording`, `company-site-messaging`).

## Impact

- Umbrella artifacts only: `openspec/changes/post-build-direction/{proposal.md,design.md,tasks.md}`.
- Execution map (change -> worktree -> owned locale keys):

| Change | Worktree | Owns |
|---|---|---|
| `proposal-offer-contract` | `wt-proposal-offer-contract` | `openspec/changes/proposal-offer-contract/*`; no locale keys by default |
| `proposal-legal-wording` | `wt-proposal-legal-wording` | `pages.privacy.*`, `pages.terms.*`, `pages.404.*` in `en.json` + `es.json` |
| `company-site-messaging` | `wt-company-site-messaging` | `routes`, `anchors`, `common.*`, `nav.*`, `footer.*`, `pages.index.*`, `pages.services.*`, `pages.about.*`, `pages.contact.*`, `pages.consulting.*`, `pages.flyer.*`, `pages.poweredBy.*`, `services.*` in `en.json` + `es.json`, plus Astro renderers if structure changes |

- No backend, validation, or form field changes: email stays optional in `ConsultingForm.tsx` and `api.ts`.
- The AI SEO one-pager (`ai-seo-STE-ESP.pdf`) is context for a separate future content/SEO effort, not part of these changes.
