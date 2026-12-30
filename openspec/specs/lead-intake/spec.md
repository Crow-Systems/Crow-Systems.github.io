# lead-intake Specification

## Purpose

Covers consulting and contact lead intake so visitors can submit in their own words by audio or text and receive a timely, plain-language next step.

## Requirements

### Requirement: Audio and text intake modes
The system SHALL offer audio and text intake modes on the consulting flow with mode-specific validation and submit paths.

#### Scenario: Audio mode requires recording plus identity
- **WHEN** a visitor submits in audio mode with name, MX-possible phone, and a recording
- **THEN** the system uploads via audio path and shows the audio success message in the visitor language

#### Scenario: Text mode requires description length
- **WHEN** a visitor submits in text mode with description under 10 trimmed characters
- **THEN** the system blocks submit, shows the description-min error, and focuses the first error

### Requirement: Identity validation and localized errors
The system SHALL validate name min 2, MX-possible phone required, optional valid email, and show localized field errors with ARIA wiring.

#### Scenario: Invalid phone blocks submit
- **WHEN** phone is not a possible MX-parsable number
- **THEN** the system shows the phone-invalid message and marks the phone field invalid

#### Scenario: Server field error maps to field
- **WHEN** the API returns a known VALIDATION_* errorKey
- **THEN** the system maps it to its field, displays the localized message, and marks that field touched

### Requirement: Draft resume and endpoint configuration
The system SHALL persist intake drafts on-device and send submissions to configured API endpoints.

#### Scenario: Returning visitor resumes draft
- **WHEN** a visitor returns with a saved consulting-draft
- **THEN** the system restores mode, values, and audio and shows the draft-restored notice with clear-draft action

#### Scenario: Endpoints come from environment
- **WHEN** the app builds
- **THEN** intake requests target `PUBLIC_API_BASE_URL` plus contact/consultation/audio-upload paths without hard-coded hosts
