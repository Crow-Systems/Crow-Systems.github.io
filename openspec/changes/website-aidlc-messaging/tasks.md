# Tasks

## 1. Offer lock (blocks drafting)

- [x] 1.1 Confirm what counts as one free spec, quota key (email/company/person), rollover, and #4 overage path and verify answers are recorded in `specs/aidlc-offer/spec.md` scenarios
- [x] 1.2 Confirm CTA destinations stay on existing intake (`/consultoria`, `/en/consulting`) and verify no new routes are required

## 2. Hero + consulting (use copywriting skill)

- [x] 2.1 Draft hero units with `copywriting` skill (headline/subhead/CTAs, 2–3 candidates each, three-question gate, no AI tells) in `en.json` and verify `astro check` passes and swap test fails for competitors
- [x] 2.2 Mirror hero + consulting intake + offer block in `es.json` with structural parity and verify `vitest run src/locales/index.test.ts` passes
- [x] 2.3 Update consulting steps (send audio, 15-min conversation, Plan <2 days) + privacy/NDA reassurance en/es and verify consulting page renders both locales

## 3. Services + FAQ + SEO

- [x] 3.1 Rewrite services process steps + CTA banners en/es to AI-DLC flow and verify en/es keys match 1:1 via locale test
- [x] 3.2 Rewrite FAQ answers (start, tech-knowledge, after-contact, cancel) + SEO titles/descriptions en/es without invented proof and verify `[NEED: ...]` flags exist where proof is missing
- [x] 3.3 Run AI-tell self-check (no contrast reveals, negation lists, pile-ons, colon reveals, em dashes in headlines) + read-aloud and verify checklist is recorded in change

## 4. Integration

- [ ] 4.1 Run `astro check`, `vitest run`, `playwright --project=chromium` consulting happy paths and verify all pass
- [x] 4.2 Manual en/es read-through of index + consulting + services and verify CTA destinations, quota numbers, and 1-hour SLA match `aidlc-offer` spec

## 5. Implicit-voice pivot (veto total, whole site, layout)

> Sections 2–3 landed explicit-direction copy (names the method). This section revises it to implicit voice and extends scope. §2–§3 boxes stay checked as work-done history; their outputs are superseded inputs here.

- [x] 5.1 Rewrite hero/consulting/CTAs/FAQ/SEO en.json under veto-total (no AI-DLC/IA/spec terms; deliverable as written document/Plan) with `copywriting` skill Diagnosis B and verify `astro check` passes
- [x] 5.2 Mirror 5.1 in es.json with structural parity and verify `vitest run src/locales/index.test.ts` passes
- [x] 5.3 Extend implicit voice to about/contact/footer/nav/services-cards en/es (CTA button site-wide to "Mandar audio"/"Send your audio") and verify en/es keys match 1:1 via locale test
- [x] 5.4 Build home how-we-work strip (`index.astro` + en) and consulting offer-rules block (`consultoria.astro` + en/consulting.astro) from new locale keys and verify `astro check` + both locales render
- [x] 5.5 Update AI-tell self-check + veto-term grep (`AI-DLC|IA|spec|especificación` in locales) and verify `vitest run`, `openspec validate --changes`
- [x] 5.6 Final en/es read-through of all touched pages and verify one-promise-per-page, quota numbers, and SLA match `aidlc-offer` spec

## Workflow follow-up

- Archive the change after review and verify `openspec/specs/site-messaging` + `aidlc-offer` reflect final copy.
