# Spec Delta

## Purpose

Defines the public offer so visitors understand what they get free, what counts, and what happens next — without ever naming the method (no AI-DLC, IA, spec, or their translations in visible copy).

## ADDED Requirements

### Requirement: Audio in, written document back
The system SHALL present audio recording as the primary path to start, with text form as equal alternative, in en and es, describing the deliverable only as written ("por escrito" / "documento" / "Plan", "in writing" / "written document" / "Plan").

#### Scenario: Visitor sends audio and gets written path
- **WHEN** a visitor submits a voice note plus name and phone on the consulting page
- **THEN** the site confirms receipt, states it will come back in writing with scope and price, and promises reply within 1 business hour

#### Scenario: Text alternative remains available
- **WHEN** a visitor prefers typing
- **THEN** the site offers the text form with the same 1-hour reply promise and no penalty

### Requirement: Method labels never appear in visible copy
The system SHALL NOT render the terms AI-DLC, IA, inteligencia artificial, artificial intelligence, spec, or especificación in any user-visible string (copy, SEO titles/descriptions, alt text).

#### Scenario: Veto-total holds across locales
- **WHEN** any locale file or rendered page is reviewed
- **THEN** none of the vetoed terms appears; the method is only ever shown through concrete mechanics (you talk, it comes back written, you approve before paying)

### Requirement: Three free write-ups per month
The system SHALL state that each contact email gets 3 audio-to-written-document generations per calendar month free, counted per audio-upload API hit and guarded by server-side anti-abuse filtering.

#### Scenario: Free quota is explicit
- **WHEN** a visitor reads the offer
- **THEN** copy states the quota in plain words (ES: "3 audios al mes por escrito gratis por correo"; EN: "3 audios a month back in writing, free, per email"), one submitted audio counts as one, and unused credits do not roll over

#### Scenario: Anti-abuse stays behind the scenes
- **WHEN** a visitor reads the offer
- **THEN** copy makes no claim about rate limits or filtering; the API enforces fair-use guards silently and the human reply confirms availability within 1 business hour

#### Scenario: Overage path is explicit
- **WHEN** a visitor exceeds 3 in a month
- **THEN** copy offers a notify-me email for next month's slots plus a pay-per-use option, without inventing a rate ([NEED: Stripe link + per-use rate])

### Requirement: Response and privacy assurances
The system SHALL promise 1-business-hour response, encrypted handling of voice notes, and optional one-page NDA before starting.

#### Scenario: Privacy reassurance near submit
- **WHEN** a visitor is about to record
- **THEN** copy states audio is encrypted, ideas stay theirs, and NDA is available on request
