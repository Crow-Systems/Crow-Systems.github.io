# Design

## Context

See `proposal.md` Why and `proposal-offer-contract/specs/aidlc-offer/spec.md` for the offer contract. Current legal copy in `src/locales/{en,es}.json` (`pages.privacy.sections`, `pages.terms.sections`) describes audio submissions "for consultation review purposes" and a 1-business-hour consulting response, with no mention of a written proposal by email or the no-email path. Both files are ~847 lines with 1:1 key parity enforced by `src/locales/index.test.ts`.

## Goals / Non-Goals

**Goals:**
- Make Privacy and Terms accurately describe: unconditional analysis, conditional email delivery of the written proposal, silent fair-use review, and the non-contractual nature of the proposal.
- Keep en/es structurally identical (same section count, same keys, same numbers).

**Non-Goals:**
- No new legal entities, jurisdictions, retention periods, or DPA commitments beyond existing text.
- No numeric quota in visible copy (3-free/month stays silent per `proposal-offer-contract`).
- No edits outside `pages.privacy.*`, `pages.terms.*`, `pages.404.*`; no Astro renderer changes; no form/API changes.

## Decisions

- **Extend existing sections instead of adding new top-level sections where possible.** Update Privacy "2. Information We Collect" / "3. How We Use the Information" / "4. Audio Submission Handling" and Terms "4. Consultation Requests" / "5. Audio Submissions" to state the analysis-always, email-conditional behavior. Alternative (new standalone "Proposal by Email" section in each) rejected: larger diff and higher en/es drift risk for the same legal meaning.
- **State the no-email path explicitly and neutrally.** Both locales say the request is still analyzed without an email, no proposal email is sent, and the analysis may be used on later human contact or request linking. This matches `proposal-offer-contract` verbatim in meaning.
- **Fair-use review without numbers.** Mention that requests are reviewed for fair use and that availability is communicated in the human dialogue when a limit is reached; do not state "3 per month".
- **Strict key ownership.** Only `pages.privacy.*`, `pages.terms.*`, `pages.404.*`; never reorder the JSON file so `wt-company-site-messaging` merges cleanly.

## Risks / Trade-offs

- [Risk] Legal copy drifts from site copy on email condition -> Mitigation: both changes consume `proposal-offer-contract` wording; read-through check in integration.
- [Risk] Parity failure between en/es sections -> Mitigation: `bunx vitest run` after editing, plus manual section-by-section comparison.

## Verification

- `bunx astro check`
- `bunx vitest run` (parity test)
- `openspec validate --changes`
