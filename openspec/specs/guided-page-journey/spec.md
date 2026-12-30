# guided-page-journey Specification

## Purpose

Defines the public site experience so that reading order, section pacing, and CTA placement guide visitors to the intake without spelling out the funnel in copy.

## Requirements

### Requirement: Scroll order leads to intake without narrating the funnel
The system SHALL order each page so that the visitor reaches the intake CTA as the natural continuation of what they have read, without a numbered or explicit step-by-step explanation of how submission works in hero, how-it-works, process, or CTA sections.

#### Scenario: Home page journey
- **WHEN** a visitor scrolls the home page in en or es
- **THEN** the hero presents the post-build outcome, the following sections advance distinct intentions, and the final CTA appears as the next step rather than a repeated funnel description

#### Scenario: Services page journey
- **WHEN** a visitor scrolls the services page in en or es
- **THEN** the process section does not enumerate "send voice or text, we analyze, you get a proposal" as a brochure list, and service cards lead toward intake through their own outcome language

### Requirement: CTA names the visitor action, not a commercial artifact
The system SHALL NOT use "proposal" / "propuesta" in CTA buttons, nav CTA, section headers, or hero/CTA descriptions; CTA labels SHALL name the visitor's action or the concrete next step.

#### Scenario: CTA review
- **WHEN** a visitor reads any primary CTA button in en or es
- **THEN** the label does not contain "proposal" or "propuesta" and fits without wrapping inside its control

#### Scenario: Artifact naming stays precise where behavior is defined
- **WHEN** a visitor reads FAQ or legal disclosures
- **THEN** the written proposal may be named plainly to describe what is delivered by email and its non-contractual status

### Requirement: One intention per section, no duplicated blocks
The system SHALL render each key string once per page and give each section a single intention; no repeated eyebrow or body paragraph SHALL appear both in the header and in a downstream section of the same page.

#### Scenario: Consulting page has no duplicated header copy
- **WHEN** a visitor loads the consulting page in en or es
- **THEN** the eyebrow and the long intake description appear once, and the "what happens next" section carries its own distinct content instead of repeating them

### Requirement: The intake form is the explanation
The system SHALL let the consulting form and its controls communicate the entry path (voice or text), so surrounding copy does not instruct the visitor to "send a voice note or text" in the hero or CTA copy.

#### Scenario: Visitor arrives at consulting
- **WHEN** a visitor reaches the consulting page
- **THEN** the audio/text modes are visible in the form itself and the surrounding copy frames the outcome and responsibility rather than giving step-by-step instructions

### Requirement: Accessible, bilingual, and behavior-preserving
The system SHALL keep en/es 1:1 parity, AA contrast, 44px touch targets, visible focus, falsifiable SEO titles/descriptions, existing routes, analytics event names, and unchanged intake behavior and legal disclosures.

#### Scenario: Reduced copy still passes gates
- **WHEN** the guided journey is applied
- **THEN** `src/locales/index.test.ts`, affected Playwright chromium tests, and visual/a11y checks pass with no new routes, endpoints, or form fields
