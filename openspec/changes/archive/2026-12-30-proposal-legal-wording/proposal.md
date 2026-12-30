# Proposal

## Why

Privacy Policy and Terms of Service currently describe audio review and a 1-business-hour consulting response, but say nothing about the written proposal by email that is now the hook of the funnel, nor about the fact that email is optional and analysis happens even when no email is provided. Legal copy must match the real behavior defined in `proposal-offer-contract` before the site promises it.

## What Changes

- Document in Privacy Policy (en/es) that submitted voice or text requests are analyzed by the API service whether or not an email was provided, and that the written proposal is delivered by email only when the visitor supplied one; otherwise the analysis may be used on later human contact or when linking the request to a future client.
- Document in Terms of Service (en/es) that submitting a request does not create a contract, that the written proposal by email is an invitation to proceed incrementally with real people responsible, and that email delivery depends on providing an email.
- Note fair-use review of requests and silent quota handling without publishing the numeric quota in visible copy.
- Keep audio handling, encryption, retention, NDA, and third-party processor sections consistent with observed behavior; do not invent new legal commitments.
- Owned worktree: `wt-proposal-legal-wording`; owns only `pages.privacy.*`, `pages.terms.*`, and `pages.404.*` in `src/locales/en.json` and `src/locales/es.json`.

## Capabilities

### New Capabilities

- `proposal-legal`: Legal disclosure contract for proposal-by-email delivery, optional-email analysis, silent fair-use review, and audio submission handling in both locales.

### Modified Capabilities

- None.

## Impact

- `src/locales/en.json` and `src/locales/es.json`: only `pages.privacy.*`, `pages.terms.*`, `pages.404.*` keys (no reordering of other keys).
- Renderers `src/pages/privacidad.astro`, `src/pages/en/privacy.astro`, `src/pages/terminos.astro`, `src/pages/en/terms.astro` consume existing keys unchanged.
- Depends on the behavior contract in `proposal-offer-contract`.
- Verification: `astro check`, `vitest run` (includes `src/locales/index.test.ts` parity), `openspec validate --changes`.
