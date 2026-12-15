# Proposal

## Why

The public offer promises 3 free audio write-ups a month, but nothing enforces it: no quota counting exists in the API, and the www client cannot even detect a limit (it reads top-level `errorKey`, the API only sends nested `error.code`, so the signal is always `undefined`). To run the silent-quota model — user tries the tool, hits the limit, gets a dialog — the API must count, signal, and capture the waitlist email.

## What Changes

- Count audio uploads per normalized email per calendar month (server-local Mexico time) against quota 3, enforced on `POST /audio/upload` only. Text consultation stays ungated.
- On exceed: HTTP 429 with machine-readable `QUOTA_EXCEEDED`, including top-level `errorKey` so the existing www `ApiError` plumbing detects it without www code changes.
- Add top-level `errorKey` (= existing `code`) to all API error responses (backward-compatible additive field). Side effect: www server-field-error mapping (`VALIDATION_*`) starts working; covered by verification tasks.
- New `waitlist` table (per `relational-schema-design`: 3NF, unique normalized email with idempotent upsert, `created_at`/`source`, index on email) + `POST /api/v1/waitlist` (validates email, normalizes lowercase/trim, upserts, returns `{ existed }`).
- New `GET /api/v1/billing/estimate-link` returning `{ url }` from new `STRIPE_PAYMENT_LINK` env (empty = pay option hidden). Simulated for now: var exists, value pending.
- Competition-safe concurrency: check-then-insert inside a transaction; residual race accepted (low abuse value) with nginx per-IP upload limits as backstop. Documented in design, not silently ignored.
- Diagnosis (copywriting skill): n/a — no user-visible copy in this change (API + contract only). www dialog copy belongs to the follow-up www change.

## Capabilities

### New Capabilities

- `audio-quota`: Silent per-email monthly quota on audio uploads — counting rule, 429 `QUOTA_EXCEEDED` signal with top-level `errorKey`, calendar-month window, ungated text path.
- `waitlist-capture`: Email waitlist for full slots — normalized unique emails, idempotent join, source tracking.
- `estimate-link-config`: Public billing-link config — `STRIPE_PAYMENT_LINK` env surfaced via endpoint, null-safe when unconfigured.

### Modified Capabilities

- None — `openspec/specs/` has no API capabilities (Change 1 specs cover www intake behavior, not API internals).

## Impact

- Target project is the **api repo** (`../api`): `src/db/schema.ts` + generated drizzle migration, `src/consulting/routes.ts` + service (quota check), `src/common/errors.ts` (top-level `errorKey`), new `src/waitlist/` or `src/common/` waitlist route+service, new billing route, `example.env` (`STRIPE_PAYMENT_LINK`), deploy relies on existing boot-time `migrate`.
- Planning artifacts live in this repo (`openspec/changes/api-silent-quota/`) since the api repo has no OpenSpec root.
- www repo: zero code changes in this change (dialog + copy = follow-up www change once the signal exists). Local e2e stack (`crowsys-db-1`, `crowsys-api-1`) already runs for verification.
- Verification: drizzle generate + boot migrate on fresh volume, quota unit/integration tests (3 pass → 4th 429 with `errorKey`), waitlist idempotency test, `GET billing` null + set cases, existing suite still green.
