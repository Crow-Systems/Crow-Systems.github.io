# Tasks

## 1. Baseline audit
- [x] 1.1 Grep `e2e-tests/` and `src/` for visible CTA strings containing "proposal" or "propuesta", and record any Playwright assertions that depend on them; verify the list is complete before editing copy (0 e2e dependencies found).

## 2. Locale copy (en/es parity per step)
- [x] 2.1 Replace CTA labels (`nav.getStarted`, `pages.index.hero.startConsultation`, `pages.index.cta.consultation`, `pages.services.cta.startConsultation`, `pages.contact.consultingLink`, `pages.flyer.content.cta`) in `en.json` and mirror in `es.json` with short visitor-action labels that contain no "proposal"/"propuesta" and do not wrap in their buttons; verify with `bunx vitest run` parity and a grep over those keys.
- [x] 2.2 Rewrite hero, CTA banner, and service-card entry strings in `pages.index.*`, `pages.services.*`, and `services.*` (en then es) so they carry post-build outcomes instead of instructing "send voice or text" or promising a "proposal"; verify parity and zero hits for the vetoed phrases.
- [x] 2.3 Repurpose the three-slot content in `pages.index.howItWorks.steps` and `pages.services.process.steps` (en/es) to advance distinct intentions without enumerating the intake funnel; verify parity and one intention per slot.
- [x] 2.4 Keep `pages.services.faq.*`, `pages.privacy.*`, and `pages.terms.*` accurate and untouched where they define the written proposal by email, optional-email analysis, and silent fair-use review; verify `bunx vitest run` parity.

## 3. Layout and journey
- [x] 3.1 Edit `src/pages/index.astro` (+ `/en/index.astro` if needed) so the reading order and CTA placement lead into `/consultoria` without a numbered funnel explanation; verify `bunx astro check` and rendered HTML in both locales.
- [x] 3.2 Edit `src/pages/servicios.astro` (+ `/en/services.astro` if needed) so the process strip and service card links carry distinct post-build intentions and lead to intake; verify `bunx astro check` and rendered HTML.
- [x] 3.3 Edit `src/pages/consultoria.astro` (+ `/en/consulting.astro` if needed) to remove the duplicated `portal` and `description2` rendering between header and "Qué sigue", letting the form's audio/text controls carry the entry path; verify each key is rendered once per page in rendered HTML.

## 4. Verification gate
- [x] 4.1 Run `bunx astro check`, `bunx vitest run`, affected `bunx playwright test --project=chromium`, and `openspec validate --changes`; confirm zero regressions in form, audio, and analytics behavior.
- [x] 4.2 Review rendered scroll order and screenshots for `/`, `/servicios`, `/consultoria` and their `/en/*` counterparts: no "proposal"/"propuesta" in CTAs or headers, no duplicated blocks, AA contrast, 44px targets, visible focus, and the CTA reachable as the natural next step (verified via `bunx astro build` rendered HTML + copy verify loop).
