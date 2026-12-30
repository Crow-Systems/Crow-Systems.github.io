# Proposal

## Why

The site still explains its own funnel in words ("send voice or text", "we analyze and write", "get a proposal") on every page, which makes it read like a brochure describing a sales process rather than a company whose site itself behaves like the service. The strong offer (you send a voice note or a few lines, we reply in writing, real people stay responsible) should be felt through reading order, pacing, and the path to the CTA, not announced as copy.

## What Changes

- **BREAKING** (experience, not API): Turn the home, services, and consulting pages into a guided journey where scroll order, hierarchy, and reduced copy lead the visitor to the intake without stating the funnel step by step.
- Remove "proposal" (and "propuesta") as the CTA noun and as a repeated headline/description term; the artifacts may still be named precisely in FAQ and legal where the behavior is defined, but buttons and section headers do not sell a "proposal".
- Remove explicit instructions that tell the visitor what to do ("Manda un audio o un texto", "Send voice or text") from hero/CTA/label copy; the CTA itself and the page flow carry the action.
- Eliminate duplicated content in `consultoria.astro`: `portal` and `description2` are currently rendered twice (header and "Que sigue" block), which restates the promise and dilutes the journey.
- Replace the numbered "how it works" / "process" explanation strips with content that advances one intention per section, without enumerating the intake steps as a brochure would.
- Keep the existing intake mechanics, validation, endpoints, Umami event names, legal disclosures, and en/es parity intact.

## Capabilities

### New Capabilities

- `guided-page-journey`: The public site experience contract — reading order, section intentions, CTA as natural continuation, and the rule that the funnel is demonstrated through layout and pacing rather than stated in copy.

### Modified Capabilities

- `site-messaging`: Supersedes the explicit "send voice or text -> written proposal" narration in hero, CTAs, how-it-works, process, and FAQ with the guided-journey contract; keeps en/es parity, falsifiable SEO, and no invented proof.

## Impact

- Renderers: `src/pages/index.astro`, `src/pages/servicios.astro`, `src/pages/consultoria.astro` and their `/en/*` counterparts; possible minor changes in `src/components/layout/DefaultLayout.astro` for CTA placement/sizing.
- Copy source: `src/locales/en.json` and `src/locales/es.json` (1:1 parity enforced by `src/locales/index.test.ts`).
- Legal (`pages.privacy.*`, `pages.terms.*`), form logic (`ConsultingForm.tsx`, `AudioRecorder.tsx`), `api.ts`, analytics event names, and routes stay unchanged.
- Verification: `bunx astro check`, `bunx vitest run`, affected `bunx playwright test --project=chromium`, `openspec validate --changes`, plus en/es read-through and scroll-order review in both engines.
