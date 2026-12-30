# Spec Delta

## ADDED Requirements

### Requirement: Copy demonstrates instead of explaining the intake
The system SHALL remove explicit intake instructions ("Manda un audio o un texto", "Send voice or text") and "proposal"-led promises from hero, CTA, how-it-works, process, and CTA-banner copy, leaving that work to page order and the form controls.

#### Scenario: Hero and CTA copy
- **WHEN** a visitor reads the hero or closing CTA on home, services, or consulting in en or es
- **THEN** no line instructs them to send audio or text and no line uses "proposal" / "propuesta" as the promised deliverable

### Requirement: Named artifacts stay precise in FAQ and legal
The system SHALL keep the exact conditional-email and non-contractual wording in FAQ and legal disclosures defined by `proposal-legal` and `proposal-offer-contract`, so removing sales-facing "proposal" copy never weakens the legal description.

#### Scenario: FAQ and legal consistency
- **WHEN** a visitor reads the FAQ or Privacy/Terms in en or es
- **THEN** the written proposal by email, optional-email analysis, and silent fair-use review are still stated accurately, with 1:1 en/es parity
