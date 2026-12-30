# Design

## Context

See proposal.md Why. The corrected base (autonomy story on index + services heroes, both locales, uncommitted in working tree) is the voice to propagate. Prior change `builder-first-messaging` is complete but unarchived; this change layers ADDED requirements on the same `site-messaging` capability. Constraint: copy-only in `src/locales/es.json` / `en.json`; keys, routes, anchors, Umami events stable.

## Goals / Non-Goals

**Goals:**
- Every marketing section carries the autonomy outcome without sounding templated.
- EN reads as native marketing copy, not translated ES (including the testimonial quote fix).
- Greppable verification: autonomy markers present, labor-led headlines absent.

**Non-Goals:**
- No new sections, components, routes, or events.
- No changes to legal text (privacy/terms), errorKeys, validation strings, or operational facts.
- No explicit AI claims anywhere.

## Decisions

1. **Thread placement per section type (variation, not template).**
   Rationale: repeating one sentence everywhere reads robotic. Cards close descriptions with the autonomy outcome; expertise items express one autonomy item each; consulting steps frame outcomes per step; FAQ answers state what runs itself where relevant. Alternative (single boilerplate line appended per section) rejected: kills the plain-words credibility the story depends on.

2. **Repetition cap with phrasing variants.**
   Autonomy marker max once per card/section. ES variants: `trabajan solas`, `se encargan solas`, `corren solos`, `sin que tengas que tocarlos`. EN variants: `run on their own`, `handle themselves`, `without you touching them`. Rationale: the thread must be felt, not counted. Verification grep counts markers per section (1–2 max).

3. **Verb swap table (labor → outcome).**
   ES: `hacemos/construimos/mantenemos X` → `X trabajan solas para que tú vendas/atiendas/crezcas`; `revisamos` → `escuchamos`; `arreglamos` → `creamos/cuidamos`. EN: `we do/build/maintain X` → `X run on their own so you can sell/serve/grow`; `review` → `listen`; `fix` → `create/care`. Structural subheads (`Creamos · Cuidamos · Escalamos`) exempt — they name the lifecycle, not the promise.

4. **EN quote rewritten as native copy, not translation.**
   "The best solution is usually the simplest. Listen, understand, and build something that holds up beats clever every time." Rationale: mirrors ES meaning (`construir algo que aguante`) while removing the repair frame (`fix`). Alternative (literal translation of ES) rejected: reads translated.

5. **ES-first per section, EN mirror immediately after, tests at the end.**
   Rationale: keeps voice consistent while memory is fresh; `vitest run` + parity script + `astro check` + `bun run build` gate the whole diff once. Alternative (all ES then all EN) rejected: doubles context-switching across 8+ sections.

## Risks / Trade-offs

- [Risk] "Solas" fatigue if over-applied → Mitigation: repetition cap + variants (decision 2), verified by per-section grep count.
- [Risk] Autonomy overpromises (systems never need anyone) → Mitigation: pair every autonomy line with the care line (we watch/care for it); never claim zero human involvement.
- [Risk] Archive-order collision on `site-messaging` deltas → Mitigation: archive `builder-first-messaging` first; this change's delta is ADDED-only so it merges cleanly on top.

## Migration Plan

1. Ensure working tree base (index + services heroes) is kept; edit remaining ES sections one by one with immediate EN mirror.
2. Run parity script, blocklist + labor-verb grep, `vitest run`, `astro check`, `bun run build`.
3. Deploy through existing pipeline; comparison continues vs `copy-fear-heavy-2026-12-02`.
4. Rollback: `git checkout -- src/locales/` + redeploy (dist is regenerated).

## Open Questions

- None blocking. Final verb variants settle during apply within the swap table.
