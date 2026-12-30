# aidlc-workflow Specification

## Purpose

Defines how this repo runs full AI-DLC so every future change preserves context from intent to operations.

## Requirements

### Requirement: Persistent AI context in both locations
The system SHALL maintain persistent AI context in repo `AGENTS.md` and `openspec/config.yaml` `context:` covering stack, conventions, bilingual, validation, and verification gates.

#### Scenario: New session loads context without re-discovery
- **WHEN** a new agent session starts on this repo
- **THEN** it reads `AGENTS.md` and OpenSpec config context and follows bilingual, form, and verification conventions without asking for them

#### Scenario: Context stays concise and inferable-free
- **WHEN** context is updated
- **THEN** it contains only constraints an agent cannot infer from code and stays under 51,200 bytes UTF-8

### Requirement: Inception ritual before implementation
The system SHALL require `explore` before `propose` for non-trivial changes, capturing NFRs, risks, and ambiguities in the change artifacts.

#### Scenario: Non-trivial change runs inception
- **WHEN** a change affects user-visible behavior or cross-cutting concerns
- **THEN** its proposal records NFRs, risks, and open questions before tasks are written

### Requirement: Continuous verification gate
The system SHALL require `astro check`, `vitest run`, and relevant `playwright` projects to pass before a change is considered construction-complete.

#### Scenario: Verification blocks completion
- **WHEN** `astro check` or `vitest run` fails
- **THEN** the change is not marked ready for archive until failures are fixed

### Requirement: Operations feedback loop
The system SHALL feed archive outcomes back into durable specs via `sync specs` so lessons persist.

#### Scenario: Archive updates durable memory
- **WHEN** a change is archived
- **THEN** its behavior deltas are synced to `openspec/specs/` instead of remaining only in `changes/archive/`
