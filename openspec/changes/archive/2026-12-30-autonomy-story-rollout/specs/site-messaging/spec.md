# Spec Delta

## ADDED Requirements

### Requirement: Autonomy thread in every marketing section
Each visitor-facing section (services cards, about expertise, consulting steps, FAQ, contact, flyer, index stats) SHALL carry the autonomy outcome in plain words (trabajan solas / run on their own, or equivalent) so the next-level story survives past the hero.

#### Scenario: Services cards end in autonomy
- **WHEN** a visitor reads any of the six service cards
- **THEN** its description or features state what runs itself and what the team does instead (vender, atender, decidir), in ES and EN.

#### Scenario: About and consulting carry the thread
- **WHEN** a visitor reads about expertise items or consulting steps
- **THEN** at least one item per block expresses systems that work on their own for the customer.

### Requirement: Outcome-first verbs over labor verbs
Section headlines and CTAs SHALL promise the customer outcome (vender, atender, crecer / sell, serve, grow) and SHALL NOT lead with labor verbs (hacemos, construimos, mantenemos / we do, we build, we maintain) as the promise itself.

#### Scenario: No labor-led headlines outside structural subheads
- **WHEN** marketing copy is reviewed in `es.json` and `en.json`
- **THEN** no hero title, CTA title, or card title leads with a labor verb, except the lifecycle structural subheads (`Creamos · Cuidamos · Escalamos` / `Create · Care · Scale`).

### Requirement: Leverage stays implicit
Copy SHALL imply operational leverage through autonomy and speed (trabajan solas, en días, sin detener tu negocio) and SHALL NOT name AI, model providers, or internal tooling, nor make credential claims.

#### Scenario: No explicit AI or credential claims
- **WHEN** copy is reviewed in both locales
- **THEN** no string names AI/IA, specific models, diplomas, or degrees, and `ingeniero/engineer` appears at most once per page as role context.

### Requirement: EN voice parity including testimonial quote
Every rewritten ES string SHALL have an EN counterpart with the same autonomy meaning, and the EN testimonial quote SHALL be build-framed to match its ES version.

#### Scenario: Quote speaks building in both locales
- **WHEN** a visitor reads the testimonial quote
- **THEN** both locales praise listening, understanding, and building what holds up, with no fix/repair framing.

### Requirement: Structural invariants hold
Locale keys, routes, anchors, and Umami event names SHALL remain unchanged throughout the rollout.

#### Scenario: Diff is locales-only
- **WHEN** the rollout ships
- **THEN** `git diff --stat` shows only `src/locales/es.json` and `src/locales/en.json`, and the existing event names still fire from their positions.
