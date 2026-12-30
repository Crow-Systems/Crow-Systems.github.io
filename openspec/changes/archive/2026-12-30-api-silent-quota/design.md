# Design

## Context

See proposal.md Why. Target: Elysia API (`../api`, Bun, drizzle `pg-core`, PostgreSQL 16, boot-time `migrate` in `src/index.ts`). Current `AudioService.upload` validates mime/size → writes file → inserts `audio_submissions` → enqueues CRM; no quota anywhere. www reads top-level `errorKey`, API sends only nested `error.code`. Planning artifacts live in the www repo (api repo has no OpenSpec root); implementation edits land in `../api`.

## Goals / Non-Goals

**Goals:**
- Enforce 3 audio uploads/email/calendar-month with a fail-fast check that stores nothing on reject.
- Give www a reliable `QUOTA_EXCEEDED` signal through its existing `ApiError.errorKey` plumbing (no www changes here).
- Waitlist capture that can't double-insert; billing link that degrades to null.

**Non-Goals:**
- No www dialog (follow-up www change once the signal exists).
- No CRM changes; quota rows still enqueue CRM normally on success.
- No real Stripe integration — env var + read endpoint only.
- No backfill (new tables only).

## Decisions

- **Quota check placement:** first thing in `AudioService.upload` after input parse, before mime validation? No — after mime/size validation, before file write. Rationale: invalid files shouldn't consume quota lookups, and rejected-over-quota attempts must not touch disk/DB. So order: validate → quota check → write file → insert row → enqueue CRM.
- **Counting source:** `SELECT COUNT(*) FROM audio_submissions WHERE lower(trim(email)) = $1 AND created_at >= date_trunc('month', now())`. Calendar month in server-local time (Mexico). No new counter table (less state, counts are exact; volume is low). Index: composite `(lower(trim(email)), created_at)` — drizzle: `index().on(sql\`lower(trim(${t.email}))\`, t.createdAt)` or a dedicated normalized generated column; prefer expression index to avoid schema churn on existing writes. Hmm — simpler and reviewable: add `email_norm` generated column? That changes existing insert paths. Decision: expression index, no new column; normalization duplicated in check query (`lower(trim(email))`).
- **Concurrency:** check-then-insert inside a transaction. Residual double-submit race accepted: worst case one extra free upload, abuse value ~zero, nginx `upload_perip` 5/m burst-20 backstops floods. Alternative (pessimistic per-email lock/counter table) rejected: machinery outweighs a free-tier edge case.
- **Error contract:** add top-level `errorKey` (= `code`) centrally in `handleApiError`/`normalizeError` — additive, all clients ignore unknown fields. This also repairs www `VALIDATION_*` field mapping as a side effect (verify: existing validation e2e). Alternative (quota-only custom shape) rejected: two error shapes to maintain; central fix is smaller.
- **Waitlist table** (per `relational-schema-design`, PostgreSQL/drizzle `pg-core`):
  `waitlist_emails(id serial PK, email varchar(255) NOT NULL UNIQUE -- stored pre-normalized lowercase/trim, source text NOT NULL DEFAULT 'quota-dialog', created_at timestamptz NOT NULL DEFAULT now())` + `CREATE INDEX waitlist_emails_email_idx ON waitlist_emails(email)`. Upsert via `onConflictDoNothing` on email → `{ existed }` from returning. No FKs (standalone capture list by design — avoids coupling to submissions). No backfill (new table). Migration via `drizzle-kit generate` + existing boot `migrate` (expand-only, zero-downtime, reversible DOWN dropping table+index).
- **Billing endpoint:** `GET /api/v1/billing/estimate-link` → `{ url: STRIPE_PAYMENT_LINK?.trim() || null }`, no auth. `example.env` documents `STRIPE_PAYMENT_LINK=` as pending. www dialog (follow-up) hides pay path on null — never a disabled button.
- **Env simulated honestly:** local `.env.prod` (gitignored, already exists for e2e) gets `STRIPE_PAYMENT_LINK=` empty; prod value pending real link. No fake URLs anywhere.

## Risks / Trade-offs

- [Risk] Month-boundary TZ confusion (UTC vs Mexico) → Mitigation: server-local month documented in spec + design; a 1-day edge drift is immaterial for a free tier.
- [Risk] Central `errorKey` addition changes every error body → Mitigation: additive-only; verified: existing mime-400 path now returns JSON `errorKey` (previously text/plain — pre-existing pipeline gap, see next risk), www suite still green.
- [Risk] Enacted finding (2026-12-15, verified by probe): plugin-scoped `onError` (`new Elysia().onError(...)` + `.use()`) does NOT take effect in Elysia 1.4 — all `AppError`s fell back to `text/plain` message-only, so the documented error contract was never sent and www field-error mapping was dead. Mitigation applied: `handleApiError` attached inline on the app instance in `src/index.ts` (single implementation; `errorHandler` export kept with a do-not-rewire warning). Elysia body-schema 422s still bypass `handleApiError` (framework default) — waitlist validates format in the service for that reason; contact/consulting schemas unchanged (out of scope).
- [Risk] Two repos, one change → Mitigation: artifacts here, code in `../api`; apply runs from `../api` with this file as reference; www untouched.
- [Trade-off] Check-then-insert race accepted (see Decisions).

## Migration Plan

1. `src/db/schema.ts`: add `waitlist_emails` (+ index) → `drizzle-kit generate` → new timestamped migration; boot `migrate` applies it (fresh + existing DBs).
2. `AudioService.upload`: quota check before file write; `AppError(..., 429, "QUOTA_EXCEEDED")`.
3. `handleApiError`: top-level `errorKey`.
4. Routes: `POST /api/v1/waitlist`, `GET /api/v1/billing/estimate-link`; `example.env` += `STRIPE_PAYMENT_LINK`.
5. Verify per tasks.md; deploy path unchanged (`up --build`, boot migrate).

## Open Questions

- None blocking. Recorded pendings (not blockers): real Stripe link value (`[NEED: Stripe link + per-use rate]`); www dialog copy/behavior (follow-up change).
