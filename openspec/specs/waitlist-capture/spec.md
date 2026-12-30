# waitlist-capture Specification

## Purpose

Captures waitlist emails from users who hit the quota, with dedupe by normalized email and full auditability.

## Requirements

### Requirement: Waitlist join is idempotent per email
The system SHALL expose `POST /api/v1/waitlist` accepting `{ email, source? }`, normalizing email (trim + lowercase, validated format), and upserting into the waitlist table; repeat joins return success with `existed: true` and create no duplicate row.

#### Scenario: First join creates a row
- **WHEN** `user@x.com` joins with source `quota-dialog`
- **THEN** the API responds 200 with `{ existed: false }` and a row exists with normalized email, source, and timestamp

#### Scenario: Repeat join is a no-op success
- **WHEN** `User@X.com` joins again
- **THEN** the API responds 200 with `{ existed: true }` and the row count is unchanged

#### Scenario: Invalid email is rejected
- **WHEN** the body email fails format validation
- **THEN** the API responds 400 `VALIDATION_ERROR` naming the email field

### Requirement: Waitlist table follows the relational design
The system SHALL store waitlist rows in table `waitlist_emails` with surrogate PK, `UNIQUE` normalized email, `NOT NULL` email + timestamps, `source` text default, and an index covering the email lookup (PostgreSQL dialect, drizzle `pg-core`, reversible migration, no backfill needed — new table).

#### Scenario: Schema migrates cleanly on deploy
- **WHEN** the app boots with the new migration (existing boot-time `migrate`)
- **THEN** the table exists with its unique constraint and index, and pre-existing tables are untouched
