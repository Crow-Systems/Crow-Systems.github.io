# Design

## Context

See `proposal.md` Why. Observed current state:
- `src/locales/{en,es}.json` is the single copy source (~847 lines each); `src/locales/index.test.ts` enforces 1:1 key parity.
- `ConsultingForm.tsx` + `api.ts`: `email` optional in both `/consultation` and `/audio/upload`; name min 2, MX-possible phone required, text description min 10.
- `api-silent-quota`: 3 free generations/month per email, rate limits guarded silently server-side, limit surfaced only in the human dialogue when reached.
- `website-aidlc-messaging` (15/16 tasks) owns the current offer and messaging specs: "audio in, written document back", "3 free write-ups per month" explicit, "1 business hour", "Plan in under 2 days", "two owners who build". Those specs are superseded by the child changes; do not edit that archived-in-flight change.
- `privacy`/`terms` currently describe audio review only and 1-business-hour consulting response; they do not describe a proposal by email.

## Goals / Non-Goals

**Goals:**
- Fix the position: building the niche app is commodity; Crow Systems owns what happens after (scale, deploy, payments, context ownership, real people seeing the client through).
- Chain the existing intake into a new outcome: voice/text -> analysis by the API service -> written proposal by email as the hook -> incremental work with real people responsible.
- Keep the 3-free/month quota hidden until reached.
- Present a company with Carlos as CEO and Christian as CTO, mentioned subtly, without "two owners who sell/build" pitch language.
- Make Privacy/Terms describe the real email-proposal behavior, including the no-email path.
- Partition work into parallelizable changes with disjoint locale-key ownership.

**Non-Goals:**
- No new routes, pricing pages, auth, Stripe integration, or quota backend (already covered by `api-silent-quota`).
- No form field or validation changes; email remains optional.
- No changes to `ConsultingForm.tsx`, `AudioRecorder.tsx`, `api.ts`, or Umami event names.
- No AI SEO content implementation from the PDF; that belongs to a separate future change.
- No edits to `website-aidlc-messaging`.

## Decisions

- **Email stays optional; delivery is conditional.** The API service analyzes every request with or without email. When email is present, the written proposal is delivered by email; when absent, the analysis still happens and the result can be used later if the person contacts us or we link the request to a future client. Copy and legal must state this without framing it as a penalty. Rejected: making email required (would contradict observed behavior and add unnecessary friction).
- **3-free/month quota stays silent.** Keep server-side counting per email (`api-silent-quota`) and surface the limit only in the human dialogue when reached. No visible copy advertises "3 gratis". Rejected: deleting the quota (owner explicitly wants it kept) or advertising it (owner wants it hidden).
- **Drop "< 2 days" from the hero/main offer; keep "1 hora habil" as a receipt acknowledgment only.** The 2-day number belonged to the old closed "scope and price" sales pitch and clashes with incremental post-build work. The 1-hour acknowledgment remains in FAQ/legal/post-submit confirmation. Rejected: keeping both numbers in the hero (reads as SLA-driven sales copy).
- **Company voice, subtle leadership.** Replace "dos duenos que construyen / quienes construyen responden" with company-level language. Carlos = CEO, Christian = CTO, mentioned subtly (e.g., in Nosotros or role attribution), never as the main selling argument. Rejected: founder-led sales framing from current copy.
- **Three child changes, one worktree each, disjoint key ownership.** Locale keys are partitioned by section so WT-2 and WT-3 never edit the same lines. `proposal-offer-contract` owns only OpenSpec (no locale edits by default). Merge order: child changes merge into the base that includes `post-build-direction`; run `vitest run src/locales/index.test.ts` after each merge to enforce parity.
- **Verification gate per child change:** `astro check`, `vitest run`, affected `playwright test --project=chromium`, `openspec validate --changes`. No backend required for copy/legal/spec changes.

## Risks / Trade-offs

- [Risk] Child changes reference `website-aidlc-messaging` specs which are not in `openspec/specs/` (no durable specs yet) -> Mitigation: child specs are written as `ADDED Requirements` in their own deltas, explicitly noting which prior in-flight strings/specs they supersede; `openspec validate --changes` checks each change independently.
- [Risk] Two worktrees editing `en.json`/`es.json` in parallel -> Mitigation: strict key ownership table in `proposal.md` and `design.md`; no reformatting or reordering of keys; parity test after merge.
- [Risk] "Propuesta por email" with optional email could read as broken promise -> Mitigation: copy says the proposal is prepared and sent by email when an email is provided, and follow-up happens through human contact otherwise; legal states the same behavior verbatim.
- [Risk] Silent quota could be read as hidden surprise -> Mitigation: `api-silent-quota` already defines human dialogue at limit; legal notes fair-use review of requests without announcing the number.

## Execution Map

```
  base commit: post-build-direction (this umbrella)
        |
        +--> wt-proposal-offer-contract   (change: proposal-offer-contract)
        +--> wt-proposal-legal-wording    (change: proposal-legal-wording)
        +--> wt-company-site-messaging    (change: company-site-messaging)
        |
        +--> merge + full verification gate
```
