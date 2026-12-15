# AGENTS.md — Crow Systems www (Astro + React)

AI-DLC operating loop for this repo: `explore` before `propose` for non-trivial changes, continuous verification during `apply`, archive feeds back via `sync specs`.

## Stack
- Astro 6 + React 19 + TypeScript strict + Tailwind CSS 3.4 + Zod 4.
- Data flow: `src/locales/{en,es}.json` (sole copy source) -> `src/pages/**/*.astro` -> React islands (`ConsultingForm`, `ContactForm`, `AudioRecorder`).
- API: `PUBLIC_API_BASE_URL` + paths (`/contact`, `/consultation`, `/audio/upload`). Never hard-code hosts.
- Analytics: `window.umami?.track(...)` + `identify(email)` on success; keep event names stable.

## Bilingual (en/es)
- All user strings live in `src/locales/en.json` + `es.json` (~847 lines each). No inline copy in Astro/TSX.
- Keep en/es keys 1:1. `src/locales/index.test.ts` enforces parity — run `vitest run` after any copy edit.
- Routes: es `/`, `/consultoria`, `/contacto`, `/servicios`; en `/en/*`. Anchors differ per locale (see `routes` + `anchors`).

## Forms (lead intake)
- Pattern: Zod schema + `useFormFields` + `useDraft` (`consulting-draft` / contact draft) + React Query mutations (`useSubmitConsultation`, `useUploadAudio`).
- Validation (observed, do not invent): name min 2, phone required + MX-possible via `libphonenumber-js`, email optional but must match basic shape when present, text-mode description min 10 trimmed. Audio mode requires blob (`audioNoBlob`).
- Server errors: `ApiError.errorKey` -> field via `VALIDATION_*` map, else network/server/unknown banner with `role=alert`. Localize via `locale.errorKeys`.
- UX: inline field errors with `aria-describedby`, `scrollToFirstError` on submit, `DraftNotice` resume/clear, success `role=status`, loading labels (`uploading`/`submitting`).

## Audio submission
- `AudioRecorder.tsx`: MediaRecorder with mime fallback (`webm` -> `mp4`/`mp3`/`wav`/`ogg`), 300s cap, live WebAudio levels, playback probe, guarded discard (confirm dialog), `micError`/`playError` feedback.
- Upload via `useUploadAudio` with `audioBlob` + identity fields; map `SERVER_UPLOAD_*`, `NETWORK_ERROR`, `UNKNOWN_ERROR` to `locale.errorKeys` without losing field values.

## Style / a11y / SEO
- Tailwind tokens (`bg-surface`, `text-on-surface`, `border-outline-variant`, `bg-primary`). Mobile-first, `44px` targets, visible focus, AA contrast.
- `SEO.astro` + `DefaultLayout.astro`: title/description per page per locale, OG + JSON-LD where present. Keep titles/descriptions falsifiable, no invented stats.

## Verification gate (required before done)
- `bunx astro check` (or `bun run build` which runs check + sitemap)
- `bunx vitest run` (or `bun run test`)
- Affected `bunx playwright test --project=chromium` (full: `bun run test:e2e` needs live backend per `docs/how-to/run-tests.md`)
- `openspec validate --changes` must pass.

## OpenSpec conventions
- Flat capabilities: `aidlc-workflow`, `lead-intake`, `audio-submission` (this change); `aidlc-offer`, `site-messaging` live in `website-aidlc-messaging`.
- Specs describe observed behavior; design explains why; tasks carry verification per task.
