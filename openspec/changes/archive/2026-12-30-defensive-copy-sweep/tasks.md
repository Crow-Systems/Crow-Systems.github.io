# Tasks

## 1. Heroes, story, mission

- [x] 1.1 Rewrite services hero desc + about headings/story/values/mission + stats descs en.json per design table and verify `grep -c` veto patterns on those lines returns 0
- [x] 1.2 Mirror 1.1 in es.json with structural parity and verify `vitest run src/locales/index.test.ts` passes

## 2. Steps, features, labels, FAQ

- [x] 2.1 Rewrite method steps + values line + service features/tech labels en.json per design table and verify rewritten lines contain no negation lists or contrast reveals
- [x] 2.2 Mirror 2.1 in es.json and reword FAQ cancel answer to lead positive in both languages, keeping the lock-in absence, and verify parity test passes

## 3. Verification

- [x] 3.1 Run veto-pattern grep over full locales (`no X, no Y` lists, `X, not Y` reveals, category-bashing openers), `astro check`, full `vitest run` and verify all green plus keep-list strings byte-identical via `git diff` review
- [x] 3.2 Read en/es touched sections aloud and verify each line passes the three-question gate and one-punch-per-page ration holds

## Workflow follow-up

- Apply only after `website-aidlc-messaging` §5 lands (same files, sequencing per design).
- Archive the change after review and verify `openspec/specs/positive-voice` reflects the final rule.
