# Spec Delta

## Purpose

Defines whole-site public messaging for the post-build offer: what happens after a niche app exists, the written proposal by email as the hook, company voice with subtle CEO/CTO attribution, silent quota, and no sales-SLA framing, consistently in en and es. Supersedes the founder-sales and explicit-quota messaging of `website-aidlc-messaging`.

## ADDED Requirements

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
