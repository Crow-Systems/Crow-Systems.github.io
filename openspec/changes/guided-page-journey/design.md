# Design

## Context

See `proposal.md` Why and `specs/guided-page-journey/spec.md`. Observed current state:
- `index.astro`: eyebrow + hero H1 + `pages.index.description` + two CTAs; stats strip (3 slots rendered); "Cómo trabajamos" 3 numbered steps; CTA banner with two buttons.
- `servicios.astro`: hero; 6 service cards each with an "Empezar con {service.title}" link; numbered 3-step "process" strip; Carlos quote + office hours; final CTA banner.
- `consultoria.astro`: header renders `portal` (line 30) and `description2` (line 40); the right column "Qué sigue" renders `portal` (line 63) and `description2` (line 72) again; then 3 step cards, Christian quote, office hours.
- `DefaultLayout.astro`: nav CTA with `min-width: 120px; white-space: nowrap; py-2.5` (from the uncommitted copy polish).
- All words live in `src/locales/{en,es}.json` (572 leaves, 1:1 parity enforced by `src/locales/index.test.ts`). Existing Umami event names and routes are stable.

## Goals / Non-Goals

**Goals:**
- Make the page flow do the explaining: each section advances one intention and the CTA reads as the natural next move.
- Remove "proposal"/"propuesta" from buttons and promotional headers while preserving precise artifact naming in FAQ and legal.
- Remove duplicated blocks in `consultoria.astro` and numbered brochure-style step strips where they restate the funnel.
- Keep accessibility, parity, analytics, routes, intake behavior, and falsifiable SEO intact.

**Non-Goals:**
- No new interaction patterns (no scroll-triggered widgets, no progressive form, no new input before the CTA). The guidance is compositional and editorial.
- No backend, validation, endpoint, or Umami event changes.
- No changes to `pages.privacy.*`, `pages.terms.*`, `pages.404.*`, or legal wording.
- No AI SEO content implementation from the PDF.

## Decisions

- **Composition, not new interaction.** The user asked for the site to lead through reading, scroll, and page use without adding a new mechanic. Rejected: scroll-reveal animations or a stepped input widget (adds motion/complexity and risks a11y and existing e2e selectors).
- **CTA as visitor action or next step, never a commercial artifact.** Replace "Pedir propuesta"/"Get a proposal" with a short label naming what the visitor does or where they land (e.g., "Cuéntanos qué sigue"/"Tell us what comes next", or "Empezar"/"Start here"). Rejected: "Get a written proposal" (sales/B2B weight, contradicts the non-contractual legal copy).
- **Remove the numbered step strips as funnel narration.** On home and services, repurpose the three-slot strips to carry distinct post-build intentions (what stays up, what stays yours, who stays responsible) rather than "send audio / we analyze / you get a proposal". Rejected: keeping the numbers and only swapping words (still reads as a brochure).
- **De-duplicate `consultoria.astro`.** Header keeps `portal` + `description2` once; the "Qué sigue" block gets its own short heading and distinct content or is removed in favor of the form's own mode controls. Rejected: leaving both copies (violates one intention per section and dilutes the path to the form).
- **Keep "por escrito" / "in writing" as the underlying promise, not the CTA noun.** The chained offer remains real; it is inferred from flow and stated precisely only in FAQ/legal. Rejected: deleting the offer concept (it is the strong differentiator).
- **Locales-first, minimal Astro changes.** Words in `en.json`/`es.json`, structural edits in `index.astro`, `servicios.astro`, `consultoria.astro` (+ `/en/*` if needed). Never reorder locale keys so any parallel work merges cleanly.

## Risks / Trade-offs

- [Risk] Removing explicit instructions hurts clarity for first-time visitors -> Mitigation: the consulting form's audio/text toggle and placeholder carry the action; FAQ explains the deliverable on demand.
- [Risk] SEO loses "proposal" keyword -> Mitigation: titles/descriptions stay falsifiable around post-build outcomes; no invented stats; legal/FAQ retain accurate terms.
- [Risk] Playwright selectors depend on CTA labels -> Mitigation: keep existing `data-umami-event` and href attributes; audit `e2e-tests` before changing any visible button string.
- [Risk] Visual pacing reads as empty rather than intentional -> Mitigation: preserve section spacing/rhythm and use one clear primary CTA per viewport; verify with rendered screenshots in both locales.

## Migration Plan

1. Audit e2e assertions for visible CTA strings, then edit `en.json` + `es.json` for CTA labels, hero/CTA copy, and repurposed strip content.
2. Apply Astro structural edits to `index.astro`, `servicios.astro`, `consultoria.astro` (and `/en/*` mirrors), removing duplicated `portal`/`description2` in consulting.
3. Run the verification gate: `bunx astro check`, `bunx vitest run`, affected `bunx playwright test --project=chromium`, `openspec validate --changes`, plus visual scroll-order review in both locales.
4. Rollback is a revert of locale strings and three Astro renderers; no data migration or backend change.
