# Tasks

## 1. Persistent context

- [x] 1.1 Write repo `AGENTS.md` (stack, en/es, Zod+RHF, Tailwind, a11y/SEO, verification gates) and verify `head AGENTS.md` shows conventions
- [x] 1.2 Derive `openspec/config.yaml` `context:` subset from AGENTS.md and verify `openspec context --json` resolves root and `openspec validate --change aidlc-full-adoption` still parses

## 2. Durable specs landing

- [x] 2.1 Confirm delta specs match observed code (ConsultingForm Zod, AudioRecorder 300s cap, errorKeys, draft keys) and verify `openspec validate --change aidlc-full-adoption` passes
- [x] 2.2 Document deferred scope (i18n, SEO/a11y) in proposal Non-Goals and verify no tasks reference them as required

## 3. Verification gate + feedback loop

- [x] 3.1 Run `astro check`, `vitest run`, affected `playwright --project=chromium` and verify all pass or record failures as blocking
- [x] 3.2 Define archive follow-up to run `openspec sync specs` (or archive) and verify `openspec status --change aidlc-full-adoption` shows planning complete

## Workflow follow-up

- Archive the change after review and verify archived specs appear under `openspec/specs/`.
