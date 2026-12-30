# aidlc-offer Specification

## Purpose

Defines the chained public offer: voice or text intake, unconditional analysis, written proposal by email as the hook, conditional email delivery, silent 3-free/month quota, and a 1-business-hour receipt acknowledgment. Supersedes the explicit-quota and "< 2 days" requirements of `website-aidlc-messaging` while preserving the existing intake API.

## Requirements

### Requirement: Voice or text in, analysis always, written proposal by email
The system SHALL accept a voice note or text request, analyze every request through the API service regardless of whether an email was supplied, and treat a written proposal delivered by email as the hook for post-build work (scaling, deployment, payments, context ownership, and real people staying responsible as the client implements their idea incrementally).

#### Scenario: Request includes an email
- **WHEN** a visitor submits audio or text together with an email
- **THEN** the API analyzes the request and the written proposal is delivered by email, after which work proceeds incrementally with real people responsible

#### Scenario: Request has no email
- **WHEN** a visitor submits audio or text without an email
- **THEN** the API still analyzes the request, no email is sent, and the analysis remains available for later human contact or linking to a future client

### Requirement: Email remains optional in both intake modes
The system SHALL keep email optional in the audio upload and text consultation paths, with no additional required field introduced by this offer.

#### Scenario: Validation unchanged
- **WHEN** a visitor submits with name, MX-possible phone, and no email
- **THEN** validation passes under both modes and the request reaches the API service

### Requirement: Three free write-ups per month stay silent until reached
The system SHALL keep the 3-free-per-calendar-month quota per email enforced silently by the API service and SHALL NOT advertise the quota in visible copy; the limit is surfaced only in the human dialogue when reached.

#### Scenario: Quota not advertised
- **WHEN** a visitor reads any page of the site
- **THEN** no visible string announces the monthly free quota or counts remaining uses

#### Scenario: Limit reached
- **WHEN** a visitor reaches the monthly limit
- **THEN** the silent anti-abuse/quota handling of `api-silent-quota` applies and the human dialogue explains availability at that point

### Requirement: One-business-hour acknowledgment confirms receipt only
The system SHALL promise a 1-business-hour acknowledgment of receipt and SHALL NOT state a numeric deadline for delivery of the written proposal.

#### Scenario: Receipt confirmation
- **WHEN** a visitor submits a request
- **THEN** the confirmation states that the request was received and acknowledged within one business hour, without stating "< 2 days" or any other proposal delivery deadline
