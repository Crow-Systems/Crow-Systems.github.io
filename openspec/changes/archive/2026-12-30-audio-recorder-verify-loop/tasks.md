# Tasks

## 1. Honest hydration detection

- [x] 1.1 Replace `waitForHydration` in `e2e-tests/helpers.ts` with a client-hydration check that listens for `[astro-island] Error hydrating` console errors and fails fast with the captured cause, and resolves only after the `ConsultingForm` island's client handlers are active; verify by pointing `PLAYWRIGHT_BASE_URL` at a dev server with a stale `node_modules/.vite` dep hash and observing an immediate hydration diagnostic instead of a 20 s timeout on `astro-island[client-render-time]`.
- [x] 1.2 Update the affected e2e specs (`consulting-audio.spec.ts`, `consulting-form.spec.ts`, `error-handling.spec.ts`) to use the updated helper without changing their assertions; verify `PLAYWRIGHT_BASE_URL=http://localhost:<clean-port> bunx playwright test e2e-tests/consulting-audio.spec.ts e2e-tests/error-handling.spec.ts --project=chromium` passes with 0 failures.

## 2. Hermetic audio submission verification

- [x] 2.1 Add Chromium-only route-mocked cases for `/audio/upload` success and mapped failure keys (`SERVER_UPLOAD_TOO_LARGE`, `SERVER_INVALID_FORMAT`, `SERVER_UPLOAD_FAILED`) in `e2e-tests/consulting-form.spec.ts` (or a new spec under `e2e-tests/`), asserting localized status/alert, draft cleared on success, and retained blob + identity fields on failure; verify `bunx playwright test <new-spec> --project=chromium` passes against a clean dev server with no backend running.
- [x] 2.2 Verify the audio-no-blob guard does not issue an upload request; extend or confirm the existing `audio mode submit without a recording` case with a request-count assertion and verify `bunx playwright test e2e-tests/consulting-form.spec.ts --project=chromium -g "audio mode submit without a recording"` passes.

## 3. Unit coverage for audio draft persistence

- [x] 3.1 Add `src/scripts/audio-draft.test.ts` with an in-memory IndexedDB fake covering save + load (blob type, bytes, duration), clear, absent duration, and unavailable/rejecting storage; verify `bunx vitest run src/scripts/audio-draft.test.ts` passes with 0 failures and no new dependencies in `package.json`.
- [x] 3.2 Run the full unit suite and confirm en/es parity is untouched; verify `bunx vitest run` and `bunx astro check` both pass with 0 errors.

## 4. Clean verification procedure and final gate

- [x] 4.1 Document the stale Vite optimize-dep cache reset (stop running `astro dev`/`bun run dev:all`, remove `node_modules/.vite`, restart) and the clean-server verification command in `docs/how-to/run-tests.md`; verify the documented command sequence reproduces 5/5 passing `consulting-audio.spec.ts` on this machine.
- [x] 4.2 Run the full verification gate from a clean local server state and confirm no product behavior changed; verify `bunx astro check`, `bunx vitest run`, affected `bunx playwright test --project=chromium` (audio, consulting form, error handling), and `openspec validate --changes` all pass, and `git diff` shows no edits to `ConsultingForm.tsx`, `AudioRecorder.tsx`, `src/locales/*.json`, `src/scripts/api.ts`, or `src/scripts/api-hooks.ts`.

## Workflow follow-up

- Archive the change after review and verify `openspec/specs/intake-verification/spec.md` reflects the final contract.
