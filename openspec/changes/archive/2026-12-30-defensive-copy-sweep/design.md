# Design

## Context

See proposal.md Why. The site already went through an implicit-voice rewrite (`website-aidlc-messaging` §5, unarchived): method labels are gone, one intention per section. What remains is the older defensive layer — denials of gadgets, middlemen, waiting rooms, jargon, lock-in — in `en.json`/`es.json`. Same locales files, disjoint lines from §5 edits.

## Goals / Non-Goals

**Goals:**
- Convert every defensive marketing line to a positive statement without losing its differentiation.
- Keep every legitimate absence byte-identical.

**Non-Goals:**
- No new positioning, no new sections, no Astro/logic/routing changes.
- No legal, error, empty-state, or 404 string changes.

## Decisions

- **Rewrite table (the whole implementation):**

  | Location (en/es key) | Current | Rewrite to |
  |---|---|---|
  | services hero desc | "We don't sell gadgets or make promises we can't keep. We build…" / "No vendemos artilugios ni promesas vacías. Construimos…" | Cut first sentence; start at "We build…" / "Construimos…" |
  | about heading | "Two owners who do the work, with no middlemen" / "…sin intermediarios" | "Two owners who do the work. You always know who answers." / "Dos dueños que hacen el trabajo. Siempre sabes quién responde." (period, not em dash — skill bans em dashes in headlines) |
  | about story | "…no account managers, no handoffs, just the two people who do the work." | "…just the two people who do the work." |
  | about story 2 | "without the big-firm price tag and handoffs" / "sin el costo ni las vueltas de una gran firma" | "with the person who builds also answering" / "directo con quien construye" (fit into sentence) |
  | mission text | "No waiting room, no middlemen, no excuses." | Cut; first sentence ("direct access…") already says it |
  | stats team desc | "No account managers, no handoffs, no wasted time" | "The builders answer. No layers between you and them." — no; positive only: "The builders answer your call themselves." |
  | stats triage desc | "…, no queues" / "…, sin filas" | Cut trailing clause |
  | steps | "No sales pitch, no jargon" / "no pitch, no jargon" / "sin ofertas ni tecnicismos" | "In 15 minutes, in your words." / "En 15 minutos, en tus palabras." |
  | values | "Built to last, not to flip" / "Construido para durar, no para vender" | "Built to last." / "Construido para durar." |
  | service feature (ES) | "…, no corazonadas" | Cut clause |
  | tech label (ES) | "En la nube, no en tu oficina" | "En la nube." |
  | software desc (EN/ES) | "…, not the other way around" / "…, no al revés" (x2 ES) | Cut clauses |
  | flyer/service feat (ES) | "Sin tiempo perdido" | Cut (benefit already stated) |
  | FAQ cancel | "No retention clauses…/Sin cláusulas…: each phase…" | Lead with the positive — "Each phase has a clear scope and price; you decide whether to continue. No forced lock-in." / "Cada fase tiene alcance y precio claros; tú decides si sigues. Sin permanencia forzada." |

- **Keep-list is a decision, not an oversight:** "No commitment" (CTA-adjacent single absence — skill-allowed), reader-voice options, functional absences, legal/error/empty/404. Alternative (sweep everything) rejected: would break error UX and legal meaning.
- **Sequence after `website-aidlc-messaging` §5:** same files, disjoint lines, but land §5 first so the base is stable. Alternative (parallel) rejected: both touch `en.json`/`es.json`, merge conflicts with no benefit.
- **Locales-only, same as §5:** no Astro changes needed — all targets are rendered strings.

## Risks / Trade-offs

- [Risk] Cutting punch leaving flat copy → Mitigation: keep one punch per page (heroes already carry it); these lines were noise, not punch — verify with read-aloud.
- [Risk] FAQ cancel loses its objection-handling teeth → Mitigation: the absence stays ("No forced lock-in"), just stops leading the sentence.
- [Trade-off] "En la nube." alone is thin — accepts thin over contrast; the term label next to it carries the meaning.

## Migration Plan

1. Land rewrites en, mirror es (table order: hero → about → mission/stats → steps → values → features → FAQ).
2. Run veto-pattern grep on rewritten lines, `vitest run src/locales/index.test.ts`, `astro check`, en/es read-aloud.
3. No rollback beyond revert.

## Open Questions

- None. Scope is a fixed line list; anything beyond it is out.
