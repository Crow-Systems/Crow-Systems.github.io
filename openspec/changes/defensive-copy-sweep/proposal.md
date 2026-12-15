# Proposal

## Why

Site copy repeatedly says what we are *not* ("No vendemos artilugios ni promesas vacías", "No waiting room, no middlemen, no excuses", "Built to last, not to flip"). Defensive copy plants the bad thing in the reader's mind, and negation lists plus "X, not Y" reveals are literal AI tells. The brand voice is plain-words confidence: state what happens.

## What Changes

- Rewrite ~12 defensive lines in `en.json` + `es.json` as positive statements (table in design.md): services hero, about headings/story/values/mission, stats descs, method steps, service features/tech labels, FAQ cancel answer.
- Preserve legitimate absences unchanged: single "No commitment"/"Sin compromiso" near CTAs, reader-voice options ("not a generic package", "without stopping my business"), functional absences ("without a manual/rebuild", error/empty/404 states), legal texts (out of scope).
- No Astro, logic, or routing changes — locales only.
- Sequencing: land on top of `website-aidlc-messaging` §5 output (same files, disjoint lines); apply this change after it.
- Diagnosis (copywriting skill): **C with B flavor — point edits** guided by an explicit voice rule. Change each flagged line plus the minimum around it to fit; leave everything else (verified clean: services cards, contact, footer) untouched.

## Capabilities

### New Capabilities

- `positive-voice`: The no-negatives contract — visible marketing copy states what happens instead of what doesn't; the only allowed absences are single CTA-adjacent risk-reversals, reader-voice options, and functional states. Owns the defensive-pattern ban list.

### Modified Capabilities

- None — `site-messaging` deltas live in the unarchived `website-aidlc-messaging` change; this change adds a separate durable rule, not a behavior edit to those lines.

## Impact

- `src/locales/en.json`, `src/locales/es.json` only (~12 lines each, disjoint from §5 edits).
- No renderers change; no intake logic touched.
- Verification: veto-pattern grep (`no X, no Y` lists, `X, not Y` reveals, category-bashing openers) → 0 hits on rewritten lines; `vitest run src/locales/index.test.ts` parity; `astro check`; en/es read-aloud.
