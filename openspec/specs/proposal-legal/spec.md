# proposal-legal Specification

## Purpose

Defines the legal disclosure contract for the chained offer: unconditional analysis of voice/text requests, proposal-by-email delivery conditioned on an email being provided, silent fair-use review, and the non-contractual status of the proposal, in both English and Spanish.

## Requirements

### Requirement: Legal describes analysis always, email delivery conditional
The system SHALL state in Privacy Policy and Terms of Service (en and es) that every voice or text request is analyzed by the API service whether or not an email is supplied, and that a written proposal is delivered by email only when the visitor has provided one.

#### Scenario: Visitor reads Privacy Policy
- **WHEN** a visitor reads the Privacy Policy in en or es
- **THEN** it states that submitted audio or text is analyzed, that the written proposal is sent by email only if an email was provided, and that without an email the analysis may be used on later human contact or when linking the request to a future client

#### Scenario: Visitor reads Terms of Service
- **WHEN** a visitor reads the Terms of Service in en or es
- **THEN** it states that submitting a request does not establish a contract, that the written proposal by email is an invitation to proceed incrementally, and that email delivery requires providing an email

### Requirement: Silent fair-use review without publishing the quota
The system SHALL disclose fair-use review of requests in legal copy without publishing the numeric monthly quota, consistent with `proposal-offer-contract` and `api-silent-quota`.

#### Scenario: Legal copy reviewed for quota disclosure
- **WHEN** a visitor reads Privacy Policy or Terms of Service in en or es
- **THEN** no visible string states the "3 per month" quota; availability is communicated in the human dialogue when a limit is reached

### Requirement: Legal en/es parity and existing protections preserved
The system SHALL keep Privacy and Terms en/es structurally identical (same sections, keys, and numbers) and SHALL NOT weaken existing audio handling, encryption, retention, NDA, or third-party processor disclosures.

#### Scenario: Parity check
- **WHEN** legal copy is changed in either locale
- **THEN** the other locale changes with the same structure and `src/locales/index.test.ts` passes
