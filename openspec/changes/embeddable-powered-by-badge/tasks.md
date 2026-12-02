# Tasks

## 1. Canonical badge source

- [x] 1.1 Create badge token + snippet builder (`src/components/badge/`) covering light/dark/compact, EN/ES label, sanitized `utm_source`, canonical UTM link, and verify `bun run test -- powered-by` passes.
- [x] 1.2 Emit self-contained inline snippet and `public/badge/powered-by.css` from the same source and verify byte-equality of rules plus CSS stays under 3 KB via unit test.
- [x] 1.3 Harden isolation (prefixed selectors, explicit font/padding/color, 44px compact target, visible focus ring, no motion) and verify against a hostile-reset fixture test rendering unchanged.

## 2. Docs and integrator DX

- [x] 2.1 Add `poweredBy` routes, ES/EN locale strings, hreflang entries, and `src/pages/powered-by.astro` + `src/pages/en/powered-by.astro` with live preview, theme/density/language switchers, and `utm_source` input, and verify `bun run build` includes both routes with correct alternates.
- [x] 2.2 Implement one-click copy (clipboard + manual-select fallback, `aria-live` confirmation, framework examples for HTML/React/Astro) and verify copy output matches the selected preview options in a component test.
- [x] 2.3 Document hosted-`<link>` alternative, version comment, and framework notes in both languages and verify the documented commands run as written by pasting each example into a blank HTML file.

## 3. Integration verification

- [x] 3.1 Add Playwright coverage for badge render across variants, copy happy path and blocked-clipboard fallback, hostile-CSS page, and keyboard focus, and verify `bun run test:e2e -- powered-by` passes.
- [x] 3.2 Run accessibility checks (AA contrast both themes, focus visibility, screen-reader name, 200% zoom reflow) and verify axe/Playwright checks pass with zero violations.
- [x] 3.3 Run `openspec validate --strict`, `bun run test`, and full `bun run build`, and verify all three pass before requesting review.
