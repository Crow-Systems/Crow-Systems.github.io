# Proposal

## Why

The corrected base ("Tecnología que trabaja por ti, mientras tu negocio crece" + "trabajan solas para que tú vendas") now positions us as next-level, but only on the index and services heroes. Every other section still speaks generic builder voice with no autonomy thread, so the site dilutes its own positioning two scrolls down and reads as a conventional dev shop again.

## What Changes

- Layer the autonomy thread (trabajan solas / run on their own; outcome verbs vender, atender, crecer) into all remaining marketing copy in `src/locales/es.json`, then mirror in `en.json`:
  - `services.*` six cards: descriptions, features, idealFor, CTAs (creation/care/growth + autonomy outcome each).
  - `pages.about`: expertise/networking/software items, founder roles, `meetTheTeamIntro`.
  - `pages.consulting`: method steps, form headings/placeholders, quote (already builder — add autonomy outcome).
  - `pages.services.faq`: answers reframed toward systems that run themselves.
  - `pages.contact`: descriptions, consulting link.
  - `pages.flyer`: service lines, footer headline/subheadline.
  - `pages.index` stats: third proof slot carries the autonomy outcome.
- Fix EN `carlosRabagoQuote` ("The best fix…") to build-framed English matching the ES version ("construir algo que aguante").
- **BREAKING (copy):** removes remaining labor-framed verbs (construimos/mantenemos as the headline promise) wherever the autonomy outcome says it better; lifecycle subheads (`Creamos · Cuidamos · Escalamos`) stay as the structural thread.
- Copy-only: no layout, component, route, key, or Umami event changes.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `site-messaging`: extends the builder-first system (introduced by the unarchived `builder-first-messaging` change) with the autonomy voice thread — outcome-first, leverage-invisible requirements for every section. Delta uses ADDED requirements only; no existing requirement text changes.

## Impact

- Affected code: `src/locales/es.json`, `src/locales/en.json` only.
- Tests: `vitest run` (locale parity), `astro check`, `bun run build`; no test expectation changes anticipated unless exact-string assertions exist.
- Analytics: event names unchanged; sequential comparison continues against the `copy-fear-heavy-2026-12-02` baseline.
- Ordering: archive `builder-first-messaging` before this change so `site-messaging` deltas stack in order.
