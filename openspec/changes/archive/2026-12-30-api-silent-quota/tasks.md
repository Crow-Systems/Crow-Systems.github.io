# Tasks

## 1. Waitlist table + migration

- [x] 1.1 Add `waitlist_emails` table + email index to `../api/src/db/schema.ts` per design (UNIQUE normalized email, source default, timestamps) and verify `drizzle-kit generate` emits one additive migration
- [x] 1.2 Apply migration against the local stack (`crowsys-db-1`) via boot `migrate` or `bun run db:migrate` and verify `\d waitlist_emails` shows PK + unique + index with existing tables untouched

## 2. Quota enforcement + error signal

- [x] 2.1 Insert quota check in `AudioService.upload` after mime/size validation and before file write (normalized email, month-trunc count, limit 3, 429 `QUOTA_EXCEEDED` via `AppError`) and verify 3 uploads succeed and the 4th returns 429 without new row/file
- [x] 2.2 Add top-level `errorKey` (= `code`) in `handleApiError` and verify existing error bodies gain only that key and the www `VALIDATION_*` mapping still classifies correctly

## 3. Waitlist + billing endpoints

- [x] 3.1 Add `POST /api/v1/waitlist` (validate + normalize + upsert, `{ existed }`) and verify first join creates, repeat join returns existed with no duplicate, bad email 400s
- [x] 3.2 Add `GET /api/v1/billing/estimate-link` from `STRIPE_PAYMENT_LINK` env plus `example.env` entry, and verify null-when-empty and verbatim-URL-when-set

## 4. Regression

- [x] 4.1 Run api suite + `astro check`/`vitest` on www (untouched, must stay green) plus manual 429-against-local-stack probe and verify the www `ApiError.errorKey` equals `QUOTA_EXCEEDED`
- [x] 4.2 Record the Stripe-link NEED and the www-dialog follow-up in the change and verify `openspec validate --changes` passes

## Workflow follow-up

- www limit dialog + silent-copy adjustments are a separate follow-up change once this signal exists; archive this change after review.
