# Proposal

## Why

The only "powered by CROW SYSTEMS" badge in production is hardcoded in `chris-cadev/rainbow-triangle` (`web/shell.html` + `web/powered-by.css`). It cannot be reused without hand-copying markup/CSS, points to the outdated `https://crow-systems.github.io/` URL, has no variants, no docs, and no copy-paste DX. Every new client site re-invents attribution, which hurts brand consistency and wastes integrator time.

## What Changes

- Canonical, dependency-free embed snippet (single `<a>` + scoped CSS) extracted from the rainbow-triangle footer and hardened for third-party pages.
- Badge variants: `light` / `dark` / `compact`, bilingual label (`powered by` / `con tecnología de` follow host page lang via `lang` attribute, brand name stays `CROW SYSTEMS`).
- Canonical link target `https://crowsystems.com.mx/?utm_source=<site>&utm_medium=badge&utm_campaign=powered-by` with per-site `utm_source` override and Umami event preserved.
- Developer experience surface: bilingual `/powered-by` (ES) + `/en/powered-by` docs page with live preview, variant switcher, one-click copy (clipboard + fallback), and framework examples (plain HTML, React, Astro).
- HCI-driven defaults: high-contrast colors meeting WCAG 2.2 AA, `44px` minimum touch target on the compact variant, visible focus ring, `prefers-reduced-motion`-safe (no animation), honest hover affordance.
- Zero-JS by default; no external font/image dependency (system font stack, text-only badge).

## Capabilities

### New Capabilities

- `powered-by-badge`: embeddable brand attribution badge and its integrator DX (snippet contract, variants, link/UTM behavior, accessibility guarantees, docs/preview/copy surface).

### Modified Capabilities

- None. The site footer (`© 2024 Crow Systems` in `DefaultLayout.astro`) and rainbow-triangle game shell are untouched; the new badge is additive.

## Impact

- Affected: `www` static site (`src/components/`, `src/pages/powered-by`, `public/badge/` assets, `src/locales` strings, sitemap/hreflang entries). No API changes, no backend dependency, no breaking changes.
- External: third-party sites paste 5–10 lines of HTML/CSS; badge must not leak styles into host pages (scoped class prefix) nor depend on Tailwind/Astro runtime.
