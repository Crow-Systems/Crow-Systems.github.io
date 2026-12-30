# Proposal

## Why

The consulting form's audio recorder appears dead in local verification: a stale Vite optimize-dep cache makes `ConsultingForm.tsx` fail to hydrate while SSR HTML still renders the controls, so every recorder click is inert and 5/5 audio e2e tests fail at hydration. `waitForHydration` does not catch this because it waits on `astro-island[client-render-time]`, a stamp present on the SSR island itself, and the audio upload path has no hermetic local verification because happy-path tests require a live backend on `localhost:9091`.

## What Changes

- Detect real island hydration in e2e helpers instead of the SSR-present `client-render-time` attribute, so a failed hydration fails fast with a clear diagnostic rather than timing out on the first click.
- Add hermetic, route-mocked Playwright coverage for the audio submission path (`/audio/upload`: success, reset after success, mapped upload errors, no-blob guard) that does not require the live API stack.
- Add unit coverage for the audio persistence bridge (`audio-draft.ts` and `useDraft` / `AudioRecorder` state contract) so the recorder's draft/duration/blob logic is verified without a browser.
- Document the dev-server / Vite optimize-dep cache reset in `docs/how-to/run-tests.md` and make the verification gate runnable from a clean local server state.

Explicitly out of scope: no change to recorder UI, copy, locale keys, validation rules, endpoints, analytics events, mime fallback, 300s cap, guarded discard, or draft keys. The `useDraft` stale-blob note is left unchanged as a known accepted behavior; this change only adds verification around current behavior.

## Capabilities

### New Capabilities

- `intake-verification`: The contract for verifying the consulting intake's React island hydration, audio draft persistence bridge, and audio/text submission paths reliably without depending on a running backend or a warm Vite cache.

### Modified Capabilities

None. No spec-level user behavior changes.

## Impact

- E2E: `e2e-tests/helpers.ts`, new/extended specs under `e2e-tests/` for audio upload and hydration detection.
- Unit: new `src/scripts/audio-draft.test.ts` (and optionally a focused hook/component test for the recorder bridge).
- Docs: `docs/how-to/run-tests.md`.
- No changes to `ConsultingForm.tsx`, `AudioRecorder.tsx`, `src/locales/*.json`, `src/scripts/api.ts`, `src/scripts/api-hooks.ts`, or `openspec/config.yaml`.
