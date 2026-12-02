# Tasks

## 1. Services cards autonomy thread (ES + EN mirror each)

- [x] 1.1 Rewrite `services.systemsConsulting` + `softwareSolutions` descriptions/features/idealFor/CTA endings with autonomy outcome and verify one marker max per card via grep.
- [x] 1.2 Rewrite `services.itInfrastructure` + `automationConsulting` with care-plus-autonomy (we watch it, it runs itself) and verify no labor-led headlines via grep.
- [x] 1.3 Rewrite `services.technicalStrategy` + `digitalTransformation` with growth-plus-autonomy outcomes and verify EN mirror matches key-by-key.

## 2. About, consulting, contact (ES + EN mirror each)

- [x] 2.1 Rewrite `pages.about` expertise/networking/software items + founder roles + `meetTheTeamIntro` with autonomy thread and verify zero `ingeniero/engineer` and zero credential claims via grep.
- [x] 2.2 Rewrite `pages.consulting` steps + form headings/placeholders + quote with autonomy outcomes and verify no `revis-/review` inspection framing remains in marketing strings via grep.
- [x] 2.3 Rewrite `pages.contact` descriptions + consulting link and verify outcome-first verbs via grep.

## 3. FAQ, flyer, stats, quote fix

- [x] 3.1 Rewrite `pages.services.faq` answers (ES + EN) toward systems-that-run-themselves and verify no breakage-first framing via grep.
- [x] 3.2 Rewrite `pages.flyer` service lines + footer + `pages.index` stats third slot with autonomy outcome and verify per-section marker cap (1–2) via grep.
- [x] 3.3 Fix EN `carlosRabagoQuote` to build-framed native copy and verify ES/EN meaning match by reading both.

## 4. Verification and readiness

- [x] 4.1 Run full blocklist + labor-verb + credential grep suite over both locales and verify zero hits outside errorKeys/legal text.
- [x] 4.2 Run `vitest run`, `astro check`, `bun run build` and verify all green with `git diff --stat` showing only `src/locales/es.json` + `en.json`.
- [x] 4.3 Confirm Umami event names unchanged via grep and note `builder-first-messaging` archives first for delta ordering.
