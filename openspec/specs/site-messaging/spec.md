# site-messaging Specification

## Purpose

Defines the builder-first marketing copy system for Crow Systems: visitors SHALL understand within one screen that we do the code for them across the full lifecycle (generate, maintain, scale), with plain-words clarity as the implicit proof of expertise.

## Requirements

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

### Requirement: Site centers the post-build lifecycle
The system SHALL present voice or text intake as the path to a written proposal by email for what comes after building an app: scaling, deployment, payments, owning the context, and real people staying responsible while the client implements their idea incrementally, in en and es.

#### Scenario: Visitor lands on the home page
- **WHEN** a visitor loads index in en or es
- **THEN** the hero and supporting sections frame Crow Systems around making what is built scale, deploy, charge, and belong to the client, with real people responsible, rather than around building the app itself

#### Scenario: No commodity-app sales pitch
- **WHEN** copy is reviewed
- **THEN** no section sells generic app development as the main differentiator and no line is a competitor-generic claim

### Requirement: Proposal by email hook with optional email
The system SHALL describe the written proposal by email as the hook, stating that every request is analyzed and that the proposal is sent by email when an email is provided, without framing the missing email as a penalty.

#### Scenario: Consulting copy explains the path
- **WHEN** a visitor reads consulting copy in en or es
- **THEN** it states that the request is analyzed, that the written proposal is sent by email if an email was provided, and that work then proceeds incrementally with real people responsible

#### Scenario: Email optional in copy
- **WHEN** a visitor submits without an email
- **THEN** no copy claims the form requires an email or that the request was rejected

### Requirement: Company voice with subtle CEO and CTO attribution
The system SHALL speak as a company rather than as two owners selling their work, and SHALL mention Carlos as CEO and Christian as CTO subtly without making them the sales argument.

#### Scenario: About and attribution
- **WHEN** a visitor reads about and team-related copy in en or es
- **THEN** the company is described as a company, Carlos is identified as CEO and Christian as CTO in a subtle mention, and phrases such as "two owners who build" or "the person who builds answers your call" do not appear

### Requirement: No advertised quota and no "< 2 days" deadline
The system SHALL NOT advertise the 3-free/month quota or a "< 2 days" proposal deadline in visible copy; the 1-business-hour acknowledgment remains scoped to receipt confirmation only.

#### Scenario: Quota hidden
- **WHEN** a visitor reads any site page in en or es
- **THEN** no visible string states "3 gratis", "3 free", or remaining quota counts

#### Scenario: No sales SLA in hero or offer
- **WHEN** a visitor reads the hero or consulting offer in en or es
- **THEN** no "< 2 days" / "< 2 dias" or other numeric proposal-delivery deadline appears; 1 business hour appears only as receipt acknowledgment

### Requirement: FAQ, SEO, CTAs, and en/es parity stay aligned
The system SHALL keep FAQ answers, CTA banners, nav/footer, SEO titles/descriptions, and CTAs consistent with the post-build offer and email-conditional proposal, with 1:1 en/es parity and no invented stats or guarantees.

#### Scenario: Parity holds
- **WHEN** a string is changed in en
- **THEN** the corresponding es string changes with the same structure, CTA destinations, and conditions

#### Scenario: SEO reflects the offer without labels
- **WHEN** search indexes consulting and index pages
- **THEN** titles/descriptions mention the post-build outcome and proposal-by-email hook without invented proof, advertised quota, or a "< 2 days" promise

### Requirement: Key ownership for parallel work
The system SHALL confine changes in this capability to `routes`, `anchors`, `common.*`, `nav.*`, `footer.*`, `pages.index.*`, `pages.services.*`, `pages.about.*`, `pages.contact.*`, `pages.consulting.*`, `pages.flyer.*`, `pages.poweredBy.*`, and `services.*`, leaving `pages.privacy.*`, `pages.terms.*`, and `pages.404.*` to `proposal-legal-wording`.

#### Scenario: No collision with legal worktree
- **WHEN** this change and `proposal-legal-wording` are applied in separate worktrees
- **THEN** no locale key is edited by both changes and the locale files are not reordered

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
