# Design

## Context

See `proposal.md` Why and `post-build-direction/design.md` for shared decisions. This change owns only the `aidlc-offer` spec delta. Observed behavior in `src/components/ConsultingForm.tsx` and `src/scripts/api.ts`: email optional in both `/consultation` and `/audio/upload`; name min 2, MX-possible phone required, text description min 10; 1-business-hour acknowledgment in post-submit status. `api-silent-quota` enforces 3 free audio generations per calendar month per email, guarded silently server-side, surfaced in the human dialogue when reached.

## Goals / Non-Goals

**Goals:**
- Define the chained offer contract: voice/text input -> API analysis (always) -> written proposal by email (when email present) -> incremental post-build work with real people responsible.
- Keep email optional and the 3-free/month quota silent until reached.
- Scope the 1-business-hour acknowledgment to receipt confirmation.

**Non-Goals:**
- No locale copy edits (owned by `company-site-messaging`), no legal copy edits (owned by `proposal-legal-wording`).
- No validation, form, API, or quota backend changes.
- No pricing or invented SLA for proposal delivery.

## Decisions

- **Analysis always, email delivery conditional.** The API service analyzes every request whether or not email is supplied. When email is present, the written proposal is delivered by email; when absent, no email is sent, the analysis still stands, and the request may be used later if the person contacts us or we link it to a future client. Alternative (require email) rejected by owner.
- **Silent quota supersedes explicit quota.** The prior requirement "Free quota is explicit" from `website-aidlc-messaging` is superseded: no visible copy announces the 3-free/month limit; the limit appears only in human dialogue when reached. The quota itself remains in force per `api-silent-quota`.
- **No "< 2 days" promise.** The prior "Plan in under 2 days" is superseded by "proposal by email, then work together little by little". No replacement numeric deadline is invented.
- **1-hour acknowledgment stays, rescoped.** It confirms receipt only, not completion of the proposal.

## Risks / Trade-offs

- [Risk] Prior in-flight change `website-aidlc-messaging` still contains contradictory requirements -> Mitigation: this delta explicitly names superseded requirements; do not edit that change; integration order places this direction on top.
- [Risk] Copy or legal change misses the conditional-email nuance -> Mitigation: `company-site-messaging` and `proposal-legal-wording` consume this spec's exact wording for the no-email path.

## Verification

- `openspec validate --changes` passes for this change.
- Cross-check with `src/locales/index.test.ts` parity after child changes land (this change edits no locale files).
