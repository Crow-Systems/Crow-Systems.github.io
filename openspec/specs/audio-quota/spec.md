# audio-quota Specification

## Purpose

Enforces the silent monthly audio quota so the www limit dialog has a reliable machine-readable signal to react to.

## Requirements

### Requirement: Monthly per-email audio quota
The system SHALL allow at most 3 successful audio uploads per normalized email per calendar month (server-local Mexico time), counting only `POST /audio/upload` attempts that pass mime/size validation; text consultation stays ungated.

#### Scenario: Third upload succeeds, fourth is rejected
- **WHEN** an email with 3 recorded uploads this month uploads again
- **THEN** the API responds HTTP 429 without storing the file or inserting a row

#### Scenario: Email matching is case- and space-insensitive
- **WHEN** uploads arrive for `User@X.com`, `user@x.com`, and `  user@x.com  `
- **THEN** all three count against the same quota bucket

#### Scenario: Text consultation is never gated
- **WHEN** an over-quota email submits `POST /consultation`
- **THEN** the request succeeds normally

### Requirement: Machine-readable limit signal
The system SHALL respond to over-quota uploads with HTTP 429, `code`/`errorKey` `QUOTA_EXCEEDED`, and a human message stating the month resets, keeping the existing `{ success, message, error: { code, details } }` envelope.

#### Scenario: www client detects the limit without code changes
- **WHEN** the www `ApiError` parses a 429 quota response
- **THEN** its existing top-level `errorKey` field equals `QUOTA_EXCEEDED`

### Requirement: Top-level errorKey on all API errors
The system SHALL include top-level `errorKey` (equal to the existing `code`) on every error response, as a backward-compatible additive field.

#### Scenario: Existing clients ignore the new field safely
- **WHEN** any error response is returned
- **THEN** the previous body shape is unchanged except the added `errorKey` key, and `VALIDATION_*` codes become mappable by the www client for the first time
