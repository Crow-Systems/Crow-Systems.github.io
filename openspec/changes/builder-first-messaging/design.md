# Design

## Context

See proposal.md Why. Current state: all marketing copy lives in `src/locales/es.json` / `en.json` and renders through `src/pages/*.astro` with no copy logic in components. Umami events are already instrumented per CTA section. `openspec list --specs` is empty, so this change introduces the first durable capability (`site-messaging`). Constraint: keep routes, anchors, locale keys, and Umami event names stable so the sequential before/after test is valid.

## Goals / Non-Goals

**Goals:**
- Establish a copy-only, reviewable pattern for builder-first tone that future pages reuse via `site-messaging` spec.
- Make generar -> mantener -> escalar unmistakable on index + servicios without adding sections or components.
- Keep ES/EN parity and keep the diff greppable (blocklist passes).

**Non-Goals:**
- No layout, component, route, or analytics-code changes.
- No new services, pricing, or process steps (15-min review + 1-page Plan stay, reframed).
- No formal A/B split infrastructure; sequential comparison only.
- No degree/diploma credential block or founders-education section.

## Decisions

1. **Copy-only in locale JSON, components untouched unless heading order forces it.**
   Rationale: smallest blast radius, full diff in two files, existing tests (`src/locales/index.test.ts`) already guard keys. Alternative (new Astro sections for lifecycle) rejected: adds layout risk with zero conversion to justify it.

2. **Lifecycle mapping for the six services (drives card subheads, not new copy structure):**
   - Generar: `softwareSolutions` (tools a tu medida), `systemsConsulting` (tools talk to each other).
   - Mantener: `itInfrastructure` (stay online), `automationConsulting` (autopilot).
   - Escalar: `digitalTransformation` (modernize by phases), `technicalStrategy` (clear decisions/roadmap).
   Rationale: matches "we do the code for you" from greenfield through growth; strategy placed at Escalar because its outcome is where to invest next. Alternative (strategy under Generar) rejected: it reads as pre-build advice, weakening the scale story.

3. **Fear blocklist enforced by grep, builder vocabulary prescribed.**
   Block (ES/EN): wrong/mal, break/fallar/romper, risks/riesgos, hiding/esconde, costs you/te cueste, sustos, panic/panico, sin dolores (as pain frame). Replace with customer verbs: creamos/hacemos por ti, cuidamos/mantenemos, escalamos/creces, vendes, atiendes. Verification is `grep -ri` over both locale files plus spec scenarios. Alternative (tone guide only, no blocklist) rejected: unenforceable in review.

4. **Implicit expertise = clarity rule, no credential claims.**
   "Ingeniero/engineer" allowed max once per page as role context ("the owner who builds"), never as "trust us, we're engineers". Each rewritten description must answer three plain questions: what we build, how you use it, how it grows. Alternative (explicit "Ing. en Sistemas" badge) rejected per user decision: breaks plain-words brand and invites academic distance.

5. **Baseline tag + sequential Umami read, no split traffic.**
   Task 0 creates annotated tag `copy-fear-heavy-YYYY-MM-DD` on `main` before edits; post-deploy compares 2-week windows of existing events via truth-board script. Alternatives (branch previews, edge split, new events) rejected: static Astro + Caddy/Page deploy has no splitter, and ~0 baseline makes sequential signal sufficient.

## Risks / Trade-offs

- [Risk] Removing all fear loses the few pain-driven leads who convert on "what's wrong" → Mitigation: keep neutral service facts (1-hr response, NDA/security, office hours) and WhatsApp suggestions reframed toward outcomes, so pain visitors still see a door.
- [Risk] ES/EN drift during rewrite (tone matches but meaning diverges) → Mitigation: key-by-key ES-first then EN mirror in same task, plus locale parity test.
- [Risk] SEO title/description churn dips rankings → Mitigation: keep length bounds, keep entity keywords (Crow Systems, sistemas, software a medida, Mexico/US/Canada), no URL/slug changes.
- [Risk] Brittle copy assertions in vitest/e2e fail → Mitigation: update expectations as part of change; grep-based spec checks are the source of truth, not exact strings.

## Migration Plan

1. `git tag -a copy-fear-heavy-YYYY-MM-DD -m "fear-heavy baseline"` on clean `main`, push tag.
2. Edit `es.json` pages (index → servicios → about → consulting → contact → flyer + common.whatsappSuggestions), then mirror `en.json`.
3. Run `astro check`, `bun run build`, `vitest run`, targeted Playwright copy checks.
4. Deploy through existing pipeline (Pages/Caddy); record deploy date for the comparison window.
5. Rollback: `git checkout <tag> -- src/locales/` + redeploy; no data migration involved.

## Open Questions

- Final Spanish verb choice (generamos vs. creamos vs. hacemos por ti) — safe to settle during apply while writing keys; spec blocklist already constrains it.
- Whether flyer QR/print copy needs shorter lifecycle lines for space — verifiable at build preview, does not change approach.
