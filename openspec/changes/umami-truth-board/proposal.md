# Proposal

## Why

Bounce rate (71%) and avg visit duration (4s) are noise at ~30 visits/month: ~2/3 of visits look bot-like (laptop, distant countries, 0s, 0 events) and warm-human visits (~8/mo from WhatsApp/LinkedIn) browse but never contact (0 whatsapp-open events). Decisions need a board that separates humans from bots and shows the warm-share funnel.

## What Changes

- Add a traffic truth board (script + rendered page/artifact, read-only against Umami API) reporting last-30d: visits, bounces, avg duration, suspected-bot share, human visits, scroll rate, contact attempts.
- Add warm-share funnel view: landing → scroll (stats-section-visible) → pill tap (service-tech-pill) → whatsapp-open/send, split by source (UTM + wa.me prefilled-text convention) and by page (/ vs /consultoria/ vs /en/).
- Establish source-attribution convention: UTM params for shared links + distinct wa.me prefilled texts per placement (GBP, LinkedIn, generic); fix canonical to strip query strings so UTM variants don't split SEO signal.
- No changes to site UX or tracking events in this change (uses existing Umami events).

## Capabilities

### New Capabilities
- `traffic-insight`: Human-vs-bot traffic truth + warm-share funnel reporting from Umami API (read-only, periodic), including attribution conventions.

### Modified Capabilities
- None.

## Impact

- Reads Umami API (`da.chrislabs.net`, website `mx.com.crowsystems`) with existing read key; no new infra.
- Follow-up (out of scope here): canonical fix, new contact events, GBP/UTM rollout — proposed as separate changes; this change only specifies the convention.
