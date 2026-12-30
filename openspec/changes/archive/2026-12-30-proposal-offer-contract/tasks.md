# Tasks

## 1. Contracts
- [x] 1.1 Write `proposal.md`, `design.md`, and `specs/aidlc-offer/spec.md` defining the chained offer, conditional email delivery, silent quota, and receipt-only 1-hour acknowledgment.
- [x] 1.2 Run `openspec validate --changes` and confirm this change passes.
  - Confirmed: 14 passed, 0 failed (including `change/proposal-offer-contract`).

## 2. Handoff
- [x] 2.1 Confirm `company-site-messaging` copy renders the conditional-email wording and omits "< 2 days" and "3 gratis".
  - Confirmed in `openspec/changes/company-site-messaging/specs/site-messaging/spec.md`: "Proposal by email hook with optional email" requires analysis of every request and proposal sent by email only when an email was provided; "No advertised quota and no '< 2 days' deadline" explicitly forbids "3 gratis", "3 free", quota counts, and "< 2 days" / "< 2 dias" or other numeric proposal-delivery deadlines.
- [x] 2.2 Confirm `proposal-legal-wording` documents analysis-without-email, proposal-by-email delivery, and silent quota.
  - Confirmed in `openspec/changes/proposal-legal-wording/specs/proposal-legal/spec.md`: "Legal describes analysis always, email delivery conditional" covers both Privacy Policy and Terms of Service (en/es), including the no-email path; "Silent fair-use review without publishing the quota" discloses fair-use review without publishing the numeric monthly quota.
