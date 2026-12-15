# Spec Delta

## Purpose

Defines user-visible messaging contracts so the whole site demonstrates the method without naming it — hero, how-we-work strip, intake + offer block, services, about, contact, footer/nav, FAQ, and SEO, consistently in en and es.

## ADDED Requirements

### Requirement: Hero demonstrates the method without naming it
The system SHALL show a hero headline, subhead, and two CTAs that demonstrate the transformation (you talk, it comes back written with scope and price) while passing the swap test and three-question gate, with none of the vetoed terms.

#### Scenario: Hero states audio to writing
- **WHEN** a visitor lands on index in en or es
- **THEN** headline promises the audio-to-written outcome, subhead adds quota plus 1-hour reply, primary CTA links to consulting intake and secondary to services

#### Scenario: No competitor-generic claims
- **WHEN** copy is reviewed
- **THEN** no line could be pasted unchanged onto a competitor site, no "seamless/robust/unlock", max one fragment and one list of three per section, zero em dashes in headlines

### Requirement: Home shows how-we-work strip
The system SHALL render a three-step strip (listen, write, build) between the hero and the stats on the home page in both languages, with words sourced from locales.

#### Scenario: Strip renders from locale keys
- **WHEN** a visitor loads index in en or es
- **THEN** the strip shows three labeled steps (ES: Escuchamos · Escribimos · Construimos; EN equivalent) between hero CTAs and stats, linking nothing or to consulting, without duplicating the hero promise verbatim

### Requirement: Consulting flow shows offer rules near the form
The system SHALL present consulting as three steps (send audio, 15-min conversation, Plan in under 2 days) plus an offer-rules block (quota, what counts, what happens next) adjacent to the intake form, consistently across locales.

#### Scenario: Steps match intake behavior
- **WHEN** a visitor reads consulting method steps
- **THEN** steps describe the written deliverable, 15-min walkthrough, and one-page Plan with fixed-fee options without contradicting form validation or upload behavior

#### Scenario: Offer block states the rules once
- **WHEN** a visitor is about to record
- **THEN** the block states quota per email, one-audio-counts-as-one, and the overage path, in the page's language, without vetoed terms

### Requirement: Whole site speaks with one implicit voice
The system SHALL carry the implicit voice across services (process, cards, CTAs), about (story, values), contact, footer, and nav labels in both languages — each section with its own intention, never restating the full promise.

#### Scenario: No section repeats the full promise
- **WHEN** the full page is read top to bottom in either language
- **THEN** the complete offer (audio, written back, quota, SLA, Plan) is stated at most once per page; every other section advances a different intention (rule, invitation, requirement, confirmation, closure)

#### Scenario: Nav and footer stay consistent
- **WHEN** a visitor navigates in en or es
- **THEN** nav labels remain wayfinding nouns while the primary CTA button uses the action voice ("Mandar audio" / "Send your audio"), and footer lines match the plain-words voice with no vetoed terms

### Requirement: FAQ and SEO stay consistent and parity-checked
The system SHALL keep FAQ answers, CTA banners, and SEO titles/descriptions consistent with the offer in both languages.

#### Scenario: En/es parity holds
- **WHEN** en copy changes
- **THEN** es copy changes with same structure, CTA destinations, quota numbers, and response SLA

#### Scenario: SEO reflects offer without labels
- **WHEN** search indexes consulting and index pages
- **THEN** titles/descriptions mention audio-to-written outcome and quota within length limits, with no vetoed terms and without invented proof

### Requirement: Unsupported claims are flagged not written
The system SHALL NOT publish uncited stats, customer names, pricing, or guarantees; missing proof becomes an explicit NEED flag.

#### Scenario: Missing proof blocks claim
- **WHEN** a requested claim lacks source (e.g., turnaround average, success rate)
- **THEN** copy omits it, records `[NEED: source description]`, and offers the closest supportable alternative
