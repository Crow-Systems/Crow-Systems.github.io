# Proposal

## Why

The current offer (`website-aidlc-messaging`: "audio in, written document back", "3 free write-ups per month" explicit, "Plan in under 2 days") sells the commodity act of building a niche app and publishes a quota that `api-silent-quota` deliberately keeps silent. The offer must instead chain the existing voice/text intake into a written proposal sent by email as the hook for post-build work (scale, deployment, payments, context ownership, real people responsible), while keeping email optional and the 3-free/month quota hidden until reached.

## What Changes

- **BREAKING** (offer semantics, not API): Replace the "scope and price in under 2 days" promise with a written proposal by email as the entry point to incremental, human-supported post-build work; keep the analysis happening for every request regardless of email.
- Email remains optional; when absent, no email is sent but the analysis still happens and may be used on later human contact or request linking.
- Keep the 3-free/month quota silent until reached (dialogue only, per `api-silent-quota`); remove the requirement to advertise the quota in visible copy.
- Remove the old "por escrito / alcance y precio" deliverable wording as the sole offer anchor; the deliverable is now a written proposal by email, conditioned on email presence.
- Keep 1-business-hour acknowledgment as receipt confirmation, not as a proposal SLA.
- Owned worktree: `wt-proposal-offer-contract`; owns only OpenSpec artifacts by default (no `en.json`/`es.json` keys unless explicitly handed off).

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `aidlc-offer`: Written proposal by email as conditional deliverable (email optional, analysis always), silent 3-free/month quota, removal of the "< 2 days" and "explicit quota" requirements, 1-hour acknowledgment scoped to receipt.

## Impact

- `openspec/changes/proposal-offer-contract/specs/aidlc-offer/spec.md` (delta).
- Inherits contract with `company-site-messaging` (renders the new offer copy) and `proposal-legal-wording` (documents email-proposal behavior and silent quota in Privacy/Terms).
- No backend, form, or API changes: `ConsultingForm.tsx` and `api.ts` keep email optional and existing endpoints unchanged.
