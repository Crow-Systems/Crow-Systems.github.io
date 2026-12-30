# Design

## Context

See proposal.md (Why). Site: Astro static (`www`), Umami self-hosted at `da.chrislabs.net`, website id `5ac62934-...` (`mx.com.crowsystems`). Existing events: `stats-section-visible`, `service-tech-pill`, `whatsapp-open/send`, hero/CTA events — currently near-zero at contact steps. Canonical (`SEO.astro:38`) includes query strings; UTM rollout depends on a later canonical fix. Volume ~30 visits/mo, so board must foreground counts + confidence, not just rates.

## Goals / Non-Goals

**Goals:**
- One reproducible artifact (markdown report and/or local script output) answering A (human-vs-bot health) + B (warm-share funnel) for any trailing window.
- Transparent heuristics a non-analyst can audit; no black-box scoring.
- Attribution convention (UTM + wa.me text) specified so future shares become separable.

**Non-Goals:**
- No site UX changes, no new Umami events, no canonical fix (separate changes).
- No GSC ingestion, no real-time dashboard, no auth/multi-user UI.
- No write access to Umami; no storing API keys in repo.

## Decisions

- **Artifact = checked-in markdown + throwaway fetch script (not a deployed page).** Why: n=30 needs a monthly glance, not infra; a script + report is reviewable and zero-maintenance. Alternative (deployed `/stats` page): rejected — exposes internal data, needs auth.
- **Heuristic bot flag, not ML.** Rule: laptop/desktop + non-MX/US + 0 events + ~0s → suspected-bot. Why: matches observed radiation (HK/SG/DE/CN/NL, laptop 20/23) and stays explainable. Alternative (Umami bot filter only): insufficient — Umami still counts these visits.
- **Contact = whatsapp-open/send + hero/CTA events union.** Why: captures any attempt regardless of entry point. Funnel steps map 1:1 to already-firing events, so no instrumentation needed.
- **Attribution = UTM where links allow + distinct wa.me prefilled text per placement (GBP/LinkedIn/generic).** Why: WhatsApp/LinkedIn strip referrers; message text survives as the label. Canonical fix deferred but noted as prerequisite before UTM in indexed URLs (GBP link stays clean until then).

## Risks / Trade-offs

- [Small-n overinterpretation] → Mitigation: low-confidence banner when visits < 100; report counts, avoid significance claims.
- [API key in local env] → Mitigation: key via env var only, never committed; read-only Bearer usage documented.
- [Heuristic mislabels real travelers/VPN users as bots] → Mitigation: heuristic shown on board; events override geography (any engagement = human).
- [Canonical/UTM interaction] → Mitigation: this change specifies convention only; GBP/link rollout waits on canonical fix.

## Migration Plan

No migration: new files under `openspec/changes/umami-truth-board/` (planning only) + future script/report artifact. Rollback = delete report. No production deploy.

## Open Questions

- None blocking; window default (30d) and heuristic thresholds can be tuned after first month of labeled shares.
