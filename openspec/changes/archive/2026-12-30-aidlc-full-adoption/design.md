# Design

## Context

See proposal.md Why. Current state: Astro 6 + React 19 + Tailwind, `ConsultingForm.tsx` (733 lines, Zod + libphonenumber-js MX, `useFormFields`/`useDraft`, `useSubmitConsultation`/`useUploadAudio`), `AudioRecorder.tsx` (MediaRecorder + WebAudio levels + 300s cap), `ContactForm` lightweight variant, `en.json`/`es.json` ~847 lines each, `openspec/specs/` empty, `openspec/config.yaml` scaffold-only, no `AGENTS.md`. Verification exists (`astro check`, `vitest`, `playwright` chromium+firefox) but not enforced as a gate.

## Goals / Non-Goals

**Goals:**
- Single source of persistent context readable by OpenCode (AGENTS.md) and OpenSpec skills (config.yaml).
- Backfill 3 durable capabilities from observed behavior without changing runtime behavior.
- Make verification and archive-to-spec feedback the default path.

**Non-Goals:**
- No runtime refactor of forms/audio in this change — specs describe current behavior.
- No new infra, monitoring stack, or Kiro/Q/Bob migration.
- No i18n or SEO/a11y durable specs yet (explicitly deferred).

## Decisions

- **Both steering locations, single voice:** `AGENTS.md` is the full file (stack, bilingual rules, form patterns, Tailwind, a11y/SEO, verification commands); `config.yaml context:` is a compressed pointer-safe subset. Alternative (one location only) rejected: OpenCode auto-loads AGENTS.md, OpenSpec skills only guarantee config.yaml.
- **Flat capability layout:** `aidlc-workflow`, `lead-intake`, `audio-submission` at top level. Alternative (nested `intake/...`) rejected: repo uses flat `src/` domains and has no existing spec organization to follow.
- **Specs describe, don't prescribe:** Deltas capture observed Zod rules, 300s cap, errorKey mapping, draft keys (`consulting-draft`), env keys. Alternative (design-first specs) rejected: would risk inventing behavior that code doesn't have.
- **Gate is local-first:** `astro check + vitest run + affected playwright` required; `test:e2e:prod` stays manual differential. Alternative (CI-only gate) rejected: contributors need fast local signal per `.mise.toml` tasks.

## Risks / Trade-offs

- [Risk] Specs rot if archive doesn't sync → Mitigation: `aidlc-workflow` REQUIRES `sync specs` on archive; tasks include validation step.
- [Risk] AGENTS.md and config.yaml diverge → Mitigation: single authoring pass in tasks (write AGENTS.md first, derive config subset), plus review checklist.
- [Risk] Over-ceremony for a marketing site → Mitigation: rituals are proportional (explore only for non-trivial; ops stays manual Dockerfile/deploy).
- [Trade-off] Three specs now vs. full coverage — accepts i18n/SEO gaps temporarily to keep change reviewable.

## Migration Plan

1. Land steering files (additive, no code impact).
2. Land `openspec/specs/` via archive + sync (additive).
3. Future changes follow new loop; no rollback needed (docs/specs only). If steering causes noise, trim config.yaml first, keep AGENTS.md.

## Open Questions

- None that block specs or tasks. Deferrable: whether to add `knip` + `measure` scripts to the gate later.
