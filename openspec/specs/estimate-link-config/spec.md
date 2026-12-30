# estimate-link-config Specification

## Purpose

Exposes the pay-per-estimate Stripe link as configuration so the www dialog can render the pay path only when it really exists.

## Requirements

### Requirement: Estimate link served from env, null-safe
The system SHALL expose `GET /api/v1/billing/estimate-link` returning `{ url }` from `STRIPE_PAYMENT_LINK` env (trimmed; empty/missing → `{ url: null }`), readable without auth, safe to call on every dialog open.

#### Scenario: Unconfigured env hides the pay path
- **WHEN** `STRIPE_PAYMENT_LINK` is unset or blank
- **THEN** the endpoint responds 200 with `{ url: null }` and the www dialog omits the pay option

#### Scenario: Configured env publishes the link
- **WHEN** `STRIPE_PAYMENT_LINK` holds a valid https URL
- **THEN** the endpoint responds 200 with that URL verbatim

### Requirement: Stripe key documented as simulated
The system SHALL document `STRIPE_PAYMENT_LINK` in `example.env` as pending-real-value, and the www dialog SHALL treat null as "option unavailable" rather than an error state.

#### Scenario: Missing link degrades gracefully
- **WHEN** the dialog fetches the config and gets null
- **THEN** only the waitlist path is shown, with no error banner or disabled pay button
