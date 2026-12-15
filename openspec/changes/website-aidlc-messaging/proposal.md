# Proposal

## Why

The site still sells generic consulting ("voice note, form, or email -> reply in 1 hour"). The premise is sharper — we work spec-first with AI inside — but the method must never be named: no "AI-DLC", no "IA", no "spec" in visible copy. The process should leak through concrete mechanics (you talk, it comes back in writing with scope and price before anyone builds). Understated mastery: as if we didn't know we use AI the right way.

## What Changes

- Rewrite site messaging so it *demonstrates* the method instead of labeling it: send audio -> get it back in writing -> decide from a one-page Plan.
- Voice rule (veto total): visible copy SHALL NOT contain AI-DLC, IA, inteligencia artificial, spec, or especificación. The deliverable is always "por escrito" / "documento" / "Plan" (ES) and "in writing" / "written document" / "Plan" (EN).
- Whole-site scope: index, servicios, consultoría, nosotros, contacto, footer, and nav labels/CTA in `en.json` + `es.json`.
- Layout (new in scope, per owner consult): home gets a "cómo trabajamos" strip (Escuchamos · Escribimos · Construimos) between hero and stats; consulting gets an offer-rules block near the form (3 free, what counts, what happens next). Structure in `index.astro` (+`en/index.astro`), `consultoria.astro` (+`en/consulting.astro`); words stay in locales.
- Keep CTAs pointing at existing intake (`/consultoria`, `/en/consulting`); no new routes or backend in this change.
- No invented stats, testimonials, or guarantees — unsupported claims become `[NEED: ...]` flags in the change, never rendered strings.
- Diagnosis (copywriting skill): **B — real voice present** (plain-words, no-jargon founder voice in current copy + owner's "se nos escapa" direction). Restore and deepen it; fix the buried lead (the method) and the repeated promise.

## Capabilities

### New Capabilities

- `aidlc-offer`: The public offer contract — audio in, written document back, 3 free/month scope and counting rule, overage behavior, languages (en/es), 1-business-hour response, NDA/privacy assurance. Owns what "free" means and the veto-total wording rule. No method labels in visible copy.
- `site-messaging`: User-visible copy contracts for the whole site — hero promise + subhead + CTAs, how-we-work strip, consulting flow (record -> Plan in <2 days) + offer-rules block, services process + cards, about/contact/footer/nav voice, FAQ answers, SEO titles/descriptions, en/es parity, CTA destinations, falsifiable claims only.

### Modified Capabilities

- None — `openspec/specs/` has no messaging specs yet; Change 1 (`aidlc-full-adoption`) is still in-flight and does not own copy.

## Impact

- Copy source: `src/locales/en.json`, `src/locales/es.json` (all `pages.*`, `services.*`, `nav`, `footer`, `common`).
- Renderers: `src/pages/index.astro` (+`en/index.astro`) for the how-we-work strip; `consultoria.astro` (+`en/consulting.astro`) for the offer-rules block; `nosotros`/`about`, `contacto`/`contact`, `servicios`/`services` pages for voice alignment (copy-only); `DefaultLayout.astro` + `SEO.astro` for titles/descriptions.
- Intake stays: `ConsultingForm.tsx`, `AudioRecorder.tsx` endpoints unchanged; this change only changes words (and two presentational blocks) around them.
- Verification: `astro check`, `vitest run` (`src/locales/index.test.ts`), `playwright` consulting happy paths, manual en/es read-through.
