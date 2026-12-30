# Design

## Context

See `proposal.md` for motivation. Observed baseline on this machine:

- A long-running `astro dev` on `:4321` (started before `.vite` caches were refreshed) served `504 (Outdated Optimize Dep)` for `libphonenumber-js.js`, `zod.js`, and `@tanstack_react-query.js`. Astro logged `[astro-island] Error hydrating /src/components/ConsultingForm.tsx`, so the SSR form rendered but no handlers were bound; `consulting-audio.spec.ts` failed 5/5 at `waitForHydration`, and 5/8 `error-handling.spec.ts` cases failed because the mocked route was never fetched.
- Running the same specs against a fresh `bun run dev --mode dev --port 4399` produced 5/5 passing `consulting-audio.spec.ts` and 2/4 passing `consulting-form.spec.ts` (the 2 failures wait on a live backend at `localhost:9091`, absent here).
- `e2e-tests/helpers.ts` waits for `astro-island[client-render-time]`, which is emitted in SSR HTML before hydration; it therefore cannot detect the failure above.
- `src/scripts/api.ts` builds request URLs from `PUBLIC_API_BASE_URL` + `/audio/upload`, `/consultation`, `/contact`. `src/scripts/audio-draft.ts` wraps IndexedDB (`cs-drafts` / `audio`) and rebuilds blobs from `arrayBuffer()` on load; `src/hooks/useDraft.tsx` persists with a 500 ms debounce plus `pagehide`.

## Goals / Non-Goals

**Goals:**
- Make hydration failure a first-class, fast e2e failure with a clear cause.
- Verify the audio-upload submission path and its localized error mapping hermetically, with no live API stack.
- Verify the IndexedDB audio draft contract in unit tests without a browser.
- Give contributors a documented, repeatable clean-server verification procedure.

**Non-Goals:**
- Changing product behavior, validation rules, copy, analytics events, API paths, or draft keys.
- Fixing the documented `useDraft` stale-blob-after-delete "ponytail" (`src/hooks/useDraft.tsx:48-51`), which is accepted current behavior.
- Replacing Playwright's dev-server management or adding a backend fixture process.

## Decisions

**1. Detect hydration through the Astro island lifecycle rather than an SSR attribute.**
Astro sets `client-render-time` when rendering the island HTML, before the client module loads. Use `page.waitForFunction` on a hydrated-only signal: the island element is hydrated when its `astro-island` custom element has completed `hydrate()` (observable via the `astro:hydrate` event or by waiting for a client-bound state such as an interactive control responding to a mode toggle). Prefer a helper that also listens for `[astro-island] Error hydrating` console errors and fails immediately with the captured message, instead of waiting out the full 20 s selector timeout. Alternative rejected: raising the timeout only — a dead island still fails later with a misleading click error.

**2. Use Playwright route interception at `**/audio/upload` for hermetic submission coverage.**
`src/scripts/api.ts` uses `PUBLIC_API_BASE_URL` (`.env.dev` → `http://localhost:9091/api/v1`), so mocks must target the configured base path rather than a hard-coded host, consistent with the repo rule. Add Chromium-only cases to `e2e-tests/consulting-form.spec.ts` (or a dedicated spec) that record a short fake-microphone clip, then fulfill `/audio/upload` with success or a mapped `errorKey` (`SERVER_UPLOAD_TOO_LARGE`, `SERVER_INVALID_FORMAT`, `SERVER_UPLOAD_FAILED`). Assert success status + draft cleared + recorder reset, or localized alert + retained blob and identity fields on error. Keep existing live-backend happy paths intact and clearly tagged. Alternative rejected: adding a mock backend server — extra process to maintain, and the suite already intercepts `/contact` and `/consultation` in `error-handling.spec.ts`.

**3. Unit-test `audio-draft.ts` with a minimal IndexedDB fake in Vitest.**
`src/test-setup.ts` runs in `jsdom`/`node` without a real IndexedDB. Provide a small in-memory `indexedDB` stub implementing `open`, `onupgradeneeded`, `createObjectStore`, `transaction`, `objectStore`, `put`, `get`, `delete`, and `close`, sufficient for `run()` in `audio-draft.ts`. Cover round-trip of blob + duration, clear, and rejection paths. Alternatively use `fake-indexeddb`; rejected to avoid a new dependency for ~80 lines of test double unless the stub proves brittle.

**4. Document cache hygiene in `docs/how-to/run-tests.md`.**
Add a short troubleshooting section: when hydration errors or `504 (Outdated Optimize Dep)` appear, stop the running `astro dev` process (or restart `bun run dev:all`), remove `node_modules/.vite`, and rerun. Note that `astro dev` started before a dependency-optimize change keeps serving stale hashes and that `waitForHydration` now surfaces this directly.

## Risks / Trade-offs

- [Risk] Hydrated-signal detection depends on Astro internals (`astro:hydrate` / island component state) → Mitigation: combine a bounded wait for a client-only DOM effect with an immediate console-error listener; fall back to the existing attribute wait only as a secondary signal, never as the sole gate.
- [Risk] Route mock glob `**/audio/upload` could miss if `PUBLIC_API_BASE_URL` changes shape → Mitigation: derive the pattern from the same `PUBLIC_API_BASE_URL` convention used by `error-handling.spec.ts` (`**/api/v1/...`) and verify with `page.waitForResponse` before assertions.
- [Risk] IndexedDB stub diverges from real browser behavior (e.g. `Blob` structured cloning) → Mitigation: keep the stub faithful for `Blob`/`arrayBuffer()` and rely on the existing browser e2e suite for real-IDB coverage.
- [Risk] Live-backend e2e assertions remain environment-dependent → Mitigation: keep them as-is and add the hermetic mocked cases so the audio verification gate runs without the backend.

## Migration Plan

No deployment or data migration. The change affects tests, helpers, and docs only; product code is untouched. Rollback is reverting those files.

## Open Questions

None.
