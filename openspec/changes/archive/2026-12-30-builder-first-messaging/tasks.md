# Tasks

## 1. Baseline safety

- [x] 1.1 Tag fear-heavy baseline on clean main and verify tag exists locally and remote (`git status --short` clean, `git tag -a copy-fear-heavy-YYYY-MM-DD`, `git push origin <tag>`, `git tag --list` shows it).
- [x] 1.2 Record pre-change Umami baseline window and verify truth-board report runs (`scripts/` truth-board command outputs event counts for hero/CTA/whatsapp/consulting).

## 2. ES copy rewrite (builder-first, fear removed)

- [x] 2.1 Rewrite `pages.index` (hero title/subtitle/description, stats labels/descs, CTA title/description/buttons) in `src/locales/es.json` to generar/mantener/escalar and verify H1 + CTA contain no blocklist words via grep.
- [x] 2.2 Rewrite `pages.services` hero/process/CTA plus all six `services.*` (title/fullDescription/features/idealFor/technologies labels/cta) in `es.json` with lifecycle mapping from design and verify each card reads as creation, care, or growth.
- [x] 2.3 Rewrite `pages.about` (heading/descriptions/mission/vision/expertise), `pages.consulting` (heading/description2/steps/quote/security neutral), `pages.contact`, and `pages.flyer` content in `es.json` and verify no degree/titulo/universidad claims and ingeniero appears only as role context.
- [x] 2.4 Rewrite `pages.services.faq` (all 8 Q/A) and `common.whatsappSuggestions` in `es.json` toward build/maintain/scale outcomes and verify answers contain no breakage-first framing via grep.

## 3. EN mirror with parity

- [x] 3.1 Mirror all section 2 rewrites key-by-key into `src/locales/en.json` and verify ES/EN key sets match (`src/locales/index.test.ts` passes) and EN contains no blocklist words.
- [x] 3.2 Update locale tests and e2e copy assertions that expect old fear strings and verify `vitest run` and targeted Playwright copy checks pass.

## 4. Verification and deploy readiness

- [x] 4.1 Run fear-blocklist and credential grep suite over both locale files and verify zero hits for blocked terms and credential claims.
- [x] 4.2 Run `astro check` and `bun run build` and verify build succeeds with no sitemap/hreflang/route changes (`git diff --stat` shows only locales + tests).
- [x] 4.3 Confirm Umami event names unchanged (`hero-start-consultation`, `hero-explore-services`, `services-cta-start`, `faq-toggle`, `whatsapp-send`) via grep in `src/pages` and verify truth-board still resolves them.
