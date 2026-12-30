# positive-voice Specification

## Purpose

Bans defensive "we are not X" marketing copy so the site states what happens instead of protesting what it isn't.

## Requirements

### Requirement: Marketing copy states what happens, not what doesn't
The system SHALL NOT render category-bashing openers, negation lists, or "X, not Y" contrast reveals in user-visible marketing strings (heroes, stories, values, mission, steps, features, FAQ answers) in en or es.

#### Scenario: Defensive openers are gone
- **WHEN** a visitor reads the services hero or about story
- **THEN** no sentence denies selling gadgets, promises, middlemen, waiting rooms, or excuses; the same space states what the business does

#### Scenario: No negation lists or contrast reveals
- **WHEN** copy is reviewed
- **THEN** there is no "no A, no B" / "sin X ni Y" sequence and no "Built to last, not to flip"-style reveal in marketing strings

### Requirement: Legitimate absences are preserved
The system SHALL keep single CTA-adjacent risk-reversals ("No commitment"/"Sin compromiso"), reader-voice options, functional absences ("without a manual", error/empty states), and legal texts unchanged.

#### Scenario: Real absences survive the sweep
- **WHEN** the sweep rewrites a section
- **THEN** "No commitment" next to CTAs, customer-worded options, and error/empty/legal strings are byte-identical before and after
