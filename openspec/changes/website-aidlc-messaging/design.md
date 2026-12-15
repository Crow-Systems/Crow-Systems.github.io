# Design

## Context

See proposal.md Why. Copy source is `src/locales/en.json` + `es.json`; renderers are `index.astro`, `consultoria.astro`/`en/consulting.astro`, `servicios.astro`/`en/services.astro`, `nosotros.astro`/`en/about.astro`, `contacto.astro`/`en/contact.astro`, `DefaultLayout.astro`/`SEO.astro`, footer/nav. Current copy names the method ("AI-DLC", "spec/especificación"); target voice demonstrates it without naming it. Intake logic (`ConsultingForm.tsx`, `AudioRecorder.tsx`) stays unchanged. Structural additions: home how-we-work strip, consulting offer-rules block. No `product-marketing.md` exists, so no tested angles to preserve.

## Goals / Non-Goals

**Goals:**
- Embody the method (messy audio -> written scope+price -> one-page Plan) so plainly that naming it becomes unnecessary — in plain en/es, whole site.
- Make the 3-free/month offer falsifiable: what counts, quota, overage, SLA — without method labels.
- One intention per section; full promise stated at most once per page.
- Keep en/es structural parity and CTA destinations intact.

**Non-Goals:**
- No new routes, pricing pages, auth, or quota enforcement backend in this change.
- No new testimonials/stats — missing proof becomes `[NEED: ...]` in the change, never rendered strings.
- No `poweredBy`, `flyer`, legal (`privacy`/`terms`/`404`) rewrites.

## Decisions

- **Use the `copywriting` skill to draft (per request):** run Diagnosis B — real voice present (plain-words founder voice + owner's "se nos escapa" direction). Restore and deepen it; fix the buried lead (the method) and the repeated promise. Decompose-and-lock per unit (hero, strip, offer block, each section header+body, FAQ answers, SEO title/desc). Keep 2–3 candidates per unit, lock best, fix worst flaw. Alternative (freehand rewrite) rejected: drifts into AI tells and competitor-generic lines.
- **Veto-total voice rule:** visible copy SHALL NOT contain AI-DLC, IA, inteligencia artificial, artificial intelligence, spec, or especificación. The deliverable is "por escrito"/"documento"/"Plan" (ES), "in writing"/"written document"/"Plan" (EN). Alternative (name the method) rejected by owner: the leak must be in the mechanics, never the label. "Plan" stays — it is an established client-facing noun, not method jargon.
- **One intention per section (see map below):** PROMESA once per page; other sections take REGLA, INVITACIÓN, ACCIÓN, REQUISITO, CONFIRMACIÓN, CIERRE, DESCUBRIMIENTO. Alternative (repeat the promise everywhere) rejected: reads as noise, kills attention.
- **Layout, locales-first with Astro structure:** words live in `en.json`/`es.json` (new keys: `pages.index.howItWorks` strip, `pages.consulting.offerBlock`); structure lives in `index.astro` (+en), `consultoria.astro` (+en). New keys must exist 1:1 in both locales or `vitest run src/locales/index.test.ts` fails the gate. Alternative (hard-code Spanish structure) rejected: breaks parity test and en pages.
- **Nav: wayfinding nouns stay, CTA turns action:** nav labels (`Servicios`, `Nosotros`, `Consultoría`, `Contacto`) unchanged; primary button becomes "Mandar audio"/"Send your audio" site-wide. Alternative (rename Consultoría) rejected: breaks wayfinding + routes naming.
- **Gate every line:** three-question gate (picturable? falsifiable? swap test fails for competitors?), ration the punch (1–2 punchy moments, rest plain declarative), leave-it-alone test before finalizing. Rationale: matches repo voice (plain words, no jargon) and avoids tell patterns.
- **Enforce No-AI-tells list:** no contrast reveals ("it's not X, it's Y"), no negation lists, no trailing pile-ons, no self-answered questions/colon reveals, no stock openers, zero em dashes in headlines, max one fragment + one list-of-three per section. Alternative (allow some) rejected: buyers read tells as untrustworthy.
- **Claims discipline:** only source-supported claims ship; declined claims name unlock (e.g., "average spec turnaround — NEED: last 20 consulting timestamps"). Rationale: legal + trust; per copywriting skill.
- **Locales-first edit:** change `en.json`/`es.json` only; Astro files only if structure forces it (eyebrows only above hero H1 and on feature names, sentence case). Alternative (edit Astro copy inline) rejected: single source of truth is locales + `index.test.ts`.

## Risks / Trade-offs

- [Risk] Overage/counting rule undefined → Mitigation: specs REQUIRE explicit overage copy without inventing price; Open Question below blocks apply if unanswered. (Resolved: notify + fixed-fee, NEED Stripe link/price.)
- [Risk] Whole-site rewrite is large (5+ pages x 2 languages + SEO + 2 layout blocks) → Mitigation: tasks order voice revision first (hero/consulting/CTAs/FAQ/SEO), then page extension (about/contact/footer/nav/cards), then layout blocks; each with en/es parity check.
- [Risk] En/es drift → Mitigation: parity task + `vitest` locale test + manual read-through.
- [Risk] Veto-total starves SEO of keywords → Mitigation: SEO leans on outcome phrasing ("por escrito", "audio", "plan", quota numbers); method terms were never search terms for buyers anyway.
- [Trade-off] Sharp offer vs. current warm-generic voice — accepts stronger promise, keeps plain-words constraint. Implicit voice deepens this: confidence without labels.

## Migration Plan

1. Land voice revision `en.json` (remove vetoed terms, one intention per section), then mirror in `es.json`.
2. Extend to about/contact/footer/nav/services-cards en/es.
3. Build home strip + consulting offer block (locales keys first, then Astro renderers en/es).
4. Run `astro check`, `vitest run`, consulting `playwright` happy paths (blocked: needs CORS-allowed backend); manual en/es read-aloud + AI-tell self-check + veto-term grep.
5. No rollback beyond revert (copy + two presentational blocks). Follow-up (not in tasks): measure CTA clicks via existing umami events.

## Open Questions (resolved 2026-12-15 via owner answers; recorded in `specs/aidlc-offer/spec.md`)

- ~~What counts as one free spec?~~ One audio-upload API hit = one spec.
- ~~Quota key?~~ Per email, plus silent server-side anti-abuse filtering.
- ~~Overage path?~~ Notify-me email for next month's slots + pay-per-use option. `[NEED: Stripe link + per-use rate]` before overage copy can name numbers.
- Should quota/overage appear in hero or only consulting section? Resolved: hero states "3 free", consulting states counting + overage. No new routes — notify + Stripe handled via existing intake/human reply until enforcement backend exists (follow-up work, not this change).

## Copy intention map (revision 2026-12-15: one job per section, no repeated promise; pivot: implicit voice, veto total, whole site)

- Hero index: PROMESA — oferta completa una sola vez (audio → por escrito, 3 gratis, 1 hora, Plan 2 días). Sin etiquetas del método.
- Stats: PRUEBA — sin cambios.
- How-we-work strip (nuevo): PROCESO visible — Escuchamos · Escribimos · Construimos (ES) entre hero y stats.
- CTA banner index: CIERRE — ángulo Plan ("¿Y si tu idea llegara con un plan?"), sin restatear la oferta.
- Services proceso paso 1: REGLA — el único lugar en servicios que enuncia cuota (1 audio = 1 por escrito).
- Services cards + CTA: INVITACIÓN y resultado ("Trae la idea y llévate el plan").
- Consulting H1: ACCIÓN — voz imperativa distinta ("Habla. Nosotros lo ponemos por escrito.").
- Consulting description2: EXPLICACIÓN — oferta completa una sola vez en esta página.
- Consulting offer block (retirado 2026-12-15 bajo modelo de cuota silenciosa: anunciaba las reglas; el límite ahora solo aparece en el diálogo al alcanzarlo — ver `api-silent-quota`): REGLAS junto al formulario (cuota, qué cuenta, qué sigue).
- Steps paso 3 + FAQ nueva: OVERAGE — notify + pay-per-use, sin precio inventado.
- FAQ inicio: REQUISITO mínimo ("Solo tu voz..."), sin restatear oferta.
- About/contacto/footer/nav: EXTENSIÓN — misma voz, intención propia por sección (historia, contacto, wayfinding).
- audioSuccess: CONFIRMACIÓN del momento post-envío.
- SEO titles/descriptions: DESCUBRIMIENTO — conservan oferta con fraseo de resultado, sin etiquetas.

## Copy self-check record (task 3.3, recorded 2026-12-15; extended 2026-12-15 for veto-total + whole site)

- Veto-term grep over `en.json` + `es.json`: `AI-DLC|IA|inteligencia artificial|artificial intelligence|spec|specs|especificación/es` → 0 hits in visible strings (verified post-rewrite; `spec`/`IA` as substrings only inside unrelated words were eyeballed — none).
- New keys `pages.index.howItWorks` + `pages.consulting.offerBlock` exist 1:1 en/es; `vitest run src/locales/index.test.ts` 7/7; full `vitest run` 52/52.
- Layout blocks render server-side in both locales (verified via dev-server HTML: strip on `/` + `/en/`, offer block on `/consultoria/` + `/en/consulting/`, nav CTA "Mandar audio"/"Send your audio"); `astro check` 0 errors.
- Banned patterns re-searched after revision: no contrast reveals, no negation lists, no trailing pile-ons, no self-answered questions or colon reveals (reader-voice "Prefer typing?"/"¿Prefieres escribir?" kept), no stock openers, no em dashes in headlines ("·" separators used in step labels).
- Ration check: one punch moment per page (hero H1 + consulting H1); body lines plain and declarative.
- Swap test: hero H1, offer lines, and step titles describe the audio-to-written + quota mechanics — not transferable to a competitor.
- Claims: quota (3/month/email, 1 audio counts as one), SLA (1 business hour), Plan (<2 days) per owner-confirmed offer. No price stated anywhere — fixed-fee option named without numbers.
- `[NEED: Stripe payment link + per-use rate]` lives in `specs/aidlc-offer/spec.md` and design Open Questions, deliberately NOT in rendered locale strings (bracket text must never reach visitors).
