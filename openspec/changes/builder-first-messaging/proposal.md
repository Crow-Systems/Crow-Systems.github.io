# Proposal

## Why

The site reads as 90% fear / 10% build ("what's wrong", "about to break", "risks", "costs you"). Visitors conclude Crow Systems only fixes breakage and never picture the core offer: we do the code for you — we generate, maintain, and scale computer systems. With ~0 conversion there is no funnel to protect, so now is the moment to rebalance toward a builder-first story where clear simple-words explanations are the implicit proof of degree-level mastery.

## What Changes

- Rewrite hero, subhead, description, stats, and CTA copy on all visitor-facing pages (index, servicios/services, nosotros/about, consultoria/consulting, contacto/contact, folleto/flyer) in both `src/locales/es.json` and `src/locales/en.json` to lead with builder lifecycle: generar (crear) -> mantener (cuidar) -> escalar.
- **BREAKING (copy):** Remove fear-first headlines entirely per user decision: "Anticipating problems before they hurt", "Worried something ... about to break?", "Find out what's wrong before it costs you", "Tell us what's wrong. We'll find what's hiding.", and FAQ answers framed around breakage/risks. Keep at most a neutral reassurance line where legally or operationally needed (response-time, NDA/security), reframed without fear words.
- Replace implicit-proof pattern: instead of naming the degree, demonstrate mastery by explaining each lifecycle stage and each service in plain words (what we build, how you use it, how it grows).
- Baseline safety: create git tag `copy-fear-heavy-YYYY-MM-DD` on current `main` before edits so the fear-heavy version is recoverable and comparable.
- Sequential validation (no split infra): deploy builder copy, then compare existing Umami events (`hero-start-consultation`, `hero-explore-services`, `services-cta-start`, `faq-toggle`, `whatsapp-send`, `consulting` submits) against pre-tag baseline via the truth-board report.

## Capabilities

### New Capabilities
- `site-messaging`: Builder-first marketing copy system — tone, lifecycle framing (generar/mantener/escalar), implicit-expertise rule (clarity as credential), and per-page headline/CTA requirements in ES+EN. Owns future tone requirements as the site evolves.

### Modified Capabilities
- None — no durable specs exist yet (`openspec list --specs` returns empty).

## Impact

- Affected code: `src/locales/es.json`, `src/locales/en.json` (`pages.index`, `pages.services` + `services.*`, `pages.about`, `pages.consulting`, `pages.contact`, `pages.flyer`, `common.whatsappSuggestions`), no layout/component logic changes expected; `src/pages/*.astro` only if a section order or heading level must move to fit the new story.
- SEO: `title`/`description` fields change; `sitemap`, `hreflang`, routes unchanged.
- Analytics: no new events required; reuse existing Umami event names for before/after comparison.
- Tests: `src/locales/index.test.ts`, vitest locale tests, and e2e copy assertions may need updated expectations; no API changes.
