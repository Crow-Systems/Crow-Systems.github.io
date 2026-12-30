# Spec Delta

## Purpose

Defines the builder-first marketing copy system for Crow Systems: visitors SHALL understand within one screen that we do the code for them across the full lifecycle (generate, maintain, scale), with plain-words clarity as the implicit proof of expertise.

## ADDED Requirements

### Requirement: Builder-first headline on every visitor page
Each visitor-facing page SHALL lead with what we build for the customer, not with breakage or risk. Fear words (wrong, break, risks, hiding, costs you, sustos, fallar, esconde) SHALL NOT appear in hero titles, CTA titles, or page descriptions.

#### Scenario: Homepage headline is builder-first
- **WHEN** a visitor loads `/` or `/en/`
- **THEN** the H1 communicates creating/caring/scaling systems for the business and contains no fear words in ES and EN.

#### Scenario: Services and consulting headlines are builder-first
- **WHEN** a visitor loads `/servicios`, `/consultoria`, or their EN equivalents
- **THEN** hero titles and CTA titles describe the outcome we build, with no "what's wrong / before it costs you" framing.

### Requirement: Full-lifecycle framing is explicit
Copy SHALL name the three lifecycle stages (generar/crear, mantener/cuidar, escalar/crecer) in plain words on index and servicios, and each of the six services SHALL map visibly to one stage without jargon.

#### Scenario: Lifecycle visible on homepage
- **WHEN** a visitor scans the index hero plus supporting section
- **THEN** they can name all three stages (we create, we keep it running, we scale it) in either locale.

#### Scenario: Services map to lifecycle
- **WHEN** a visitor reads the six service cards
- **THEN** each card's outcome reads as creation, care, or growth, using customer verbs (vendes, atiendes, creces) rather than technical nouns.

### Requirement: Implicit expertise through clarity
Copy SHALL demonstrate mastery by explaining complex systems in simple words and SHALL NOT name degrees, diplomas, or credential claims. The word "ingeniero/engineer" MAY appear only as role context ("the owner who builds"), never as authority argument.

#### Scenario: No credential name-dropping
- **WHEN** copy is reviewed in `es.json` and `en.json`
- **THEN** no headline, description, or FAQ answer contains degree, titulo, universidad, or equivalent credential claim.

#### Scenario: Plain-words test
- **WHEN** a non-technical owner reads any hero or service description
- **THEN** it states what we build, how they use it, and how it grows, without requiring technical vocabulary.

### Requirement: Bilingual parity
Every rewritten ES string SHALL have an EN counterpart with the same builder meaning, lifecycle stage, and absence of fear words; routes, anchors, and locale keys SHALL NOT change.

#### Scenario: ES and EN match
- **WHEN** `src/locales/es.json` and `en.json` are compared key-by-key for rewritten pages
- **THEN** each key pair conveys the same builder promise and neither contains fear words.

### Requirement: Proof points support building
Stats, testimonials, and FAQ SHALL support the builder story (what we created, how it runs, how it scaled) and SHALL NOT reintroduce fear headlines. Operational facts (1-hour response, NDA/security, office hours) MAY remain but reframed neutrally.

#### Scenario: Stats are builder-oriented
- **WHEN** a visitor reads homepage stats
- **THEN** at least two of three stats describe creation/care/growth outcomes, with response-time stated as service fact, not rescue promise.

#### Scenario: FAQ answers build confidence
- **WHEN** a visitor expands any FAQ item
- **THEN** the answer explains how we build/maintain/scale in plain words and contains no breakage-first framing.

### Requirement: Analytics continuity for sequential test
Existing Umami event names (`hero-start-consultation`, `hero-explore-services`, `services-cta-start`, `faq-toggle`, `whatsapp-send`, consulting submits) SHALL remain unchanged so pre-tag and post-deploy behavior is comparable.

#### Scenario: Events unchanged
- **WHEN** the builder copy ships
- **THEN** clicking the same CTA positions fires the same event names as before, verifiable in the truth-board report.
