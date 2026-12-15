# Proposal

## Why

AI loses project context every session: no durable specs exist (`openspec list --specs` is empty), no steering files exist, and requirements live only in ephemeral changes. Adopt full AI-DLC so intent-to-spec-to-build is preserved across the lifecycle for this Astro + React site.

## What Changes

- Add persistent AI context in **Both** places: repo `AGENTS.md` + `openspec/config.yaml` `context:` (bilingual en/es, Zod + React Hook Form, Tailwind, component/layout conventions, SEO/a11y AA, `astro check + vitest + playwright` gates).
- Backfill durable behavior specs from current code (read-only first, no behavior change): lead intake forms and audio submission.
- Define full AI-DLC rituals for this repo: inception (`explore` before `propose`, NFRs + risks each change), construction (`apply` + continuous verification), operations (archive feeds back via `sync specs`, manual deploy stays in `Dockerfile` + `deploy/`).
- Define verification gate and ops feedback loop so future changes preserve context instead of re-learning it.
- Out of scope: migrating to Kiro/Q/Bob, new infra, rewrite of forms/audio, i18n and SEO/a11y specs (deferred).

## Capabilities

### New Capabilities

- `aidlc-workflow`: Full AI-DLC operating loop for this repo — persistent context locations, inception/construction/operations rituals, continuous verification gate, archive-to-spec feedback. Owns how future changes are run.
- `lead-intake`: Consulting + contact intake behavior — audio/text modes, Zod validation (name min 2, MX-possible phone, optional email, description min 10 in text mode), local draft resume, server `errorKeys` mapping to fields, `PUBLIC_API_BASE_URL` endpoints, success/error/loading states in en/es.
- `audio-submission`: Voice-note capture and upload — MediaRecorder with mime fallback, 300s cap, live levels, playback/probe, discard confirm, mic/play error feedback, upload via `useUploadAudio` with size/format/network error mapping, en/es strings.

### Modified Capabilities

- None — `openspec/specs/` is empty; this change only adds.

## Impact

- New: `AGENTS.md`, `openspec/config.yaml` `context:`, `openspec/specs/aidlc-workflow/spec.md`, `lead-intake/spec.md`, `audio-submission/spec.md` (via deltas in this change).
- Existing code read (no behavior change now): `src/components/ConsultingForm.tsx`, `ContactForm.tsx`, `AudioRecorder.tsx`, `WaveformBars.tsx`, `PhoneInput.tsx`, `FormField.tsx`, `src/hooks/useFormFields.ts`, `useDraft.tsx`, `src/scripts/api*.ts`, `form-draft.ts`, `src/locales/en.json`, `es.json`.
- Tests/docs: `vitest`, `e2e-tests/` (chromium + firefox happy paths), `docs/how-to/run-tests.md`, `Dockerfile`, `deploy/`, `.mise.toml` tasks.
