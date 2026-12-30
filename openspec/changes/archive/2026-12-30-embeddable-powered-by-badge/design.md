# Design

## Context

See `proposal.md` for motivation. Current state:

- Source of truth to extract: `chris-cadev/rainbow-triangle` `web/shell.html:57-63` + `web/powered-by.css` — absolute-positioned top footer, `Space Grotesk 11px`, `rgba(255,255,255,0.25)` idle → `#218bf6` on white hover, hardcoded `https://crow-systems.github.io/`.
- Target project `www` is Astro 5 static (`output: 'static'`, `site: https://crowsystems.com.mx`), bilingual via `src/locales/*.json` + paired pages (`src/pages/privacidad.astro` ↔ `src/pages/en/privacy.astro`), routes registered in `locales.*.routes` and hreflang map in `astro.config.ts`.
- Badge must work on unknown third-party stacks with strict CSP, no build step, and unknown global CSS.

## Goals / Non-Goals

**Goals:**
- One canonical snippet source that generates the docs copy output, the hosted CSS file, and framework examples from the same tokens.
- Integrator time-to-first-badge under 60 seconds with no docs hunting (recognition over recall).
- Accessible by default with no integrator effort.

**Non-Goals:**
- No JavaScript widget, Shadow DOM, iframe, image/logo-mark version, or backend ping — text-only anchor only in this change.
- No changes to `rainbow-triangle` game shell or to the `www` site footer.
- No WordPress plugin, npm package, or versioned CDN API.

## Decisions

### 1. Scoped CSS + single anchor, not iframe / Shadow DOM
Single `<a class="cs-powered-by ...">` plus a `<style>` block scoped under `.cs-powered-by` prefix. System font stack only.
- Alternatives: iframe (strong isolation but breaks tab order semantics, needs hosting, blocked by `frame-ancestors`); Shadow DOM (needs JS, violates zero-JS budget, fails in no-JS emails/CMS).
- Why: copy-paste works everywhere including strict-CSP CMSs, preserves native link semantics for AT/SEO, style leaks contained by prefix + child combinators.

### 2. Self-contained inline snippet as primary, hosted CSS as secondary
Docs "copy" emits `<style>` + `<a>` together (~2 KB). `public/badge/powered-by.css` ships the identical rules for sites that prefer `<link>` and auto-updates.
- Alternative: hosted-only `<link>` — rejected: adds a render-blocking request, version drift when we restyle, and fails offline.
- Single source: `src/components/badge/powered-by.css.ts` (or `.ts` token module) generates both outputs; unit test asserts byte-equality of rules.

### 3. Variant + language via data attributes
`data-cs-theme="light|dark"`, `data-cs-density="default|compact"`, `lang="es|en"` on the anchor. One snippet shape, docs switcher just rewrites attributes.
- Alternative: separate snippet per variant — rejected: 6 snippets to maintain, violates HCI minimalism (Hick's law).
- Compact keeps 44px min-height via padding (not fixed height) so zoom/reflow never clips.

### 4. Link contract with sanitized `utm_source`
Base `https://crowsystems.com.mx/?utm_medium=badge&utm_campaign=powered-by&utm_source=<site>`, default `utm_source=client-site`. Docs input sanitizes to `[a-z0-9-]` (max 40 chars), fallback to default on empty. Keep `target="_blank" rel="noopener noreferrer"` and `data-umami-event="powered-by-badge-click"`.
- Alternative: path per client (`/r/<id>`) — rejected: needs backend + redirect maintenance; UTM works with existing analytics.

### 5. Docs as Astro static pages + inline vanilla script
New routes `poweredBy: "/powered-by"` (ES) and `"/en/powered-by"` (EN), pages `src/pages/powered-by.astro` + `src/pages/en/powered-by.astro`, strings in `locales/*.json`, hreflang entries in `astro.config.ts`. Interactivity (preview, option state, copy) is a small `is:inline` script — no React island — so badge CSS never depends on framework runtime.
- Copy: `navigator.clipboard.writeText` → success announcement via `aria-live="polite"`; `catch` → select `<code>` content + show manual-copy hint (recognition + error recovery per Nielsen heuristics).

### 6. HCI defaults baked in
Three options max with preselected `light/default/EN-or-page-lang`; live preview above the copy box (visibility of system status); copy button label changes to confirmation for 2s (feedback); focus-visible 2px outline with 3:1 contrast against both themes; no motion anywhere (`prefers-reduced-motion` has nothing to disable).

## Risks / Trade-offs

- [Risk] Hostile host CSS (e.g. `a { all: unset }` or `* { box-sizing }`) breaks badge → Mitigation: badge sets its own `display`, `padding`, `color`, `text-decoration`, `font` explicitly; e2e fixture page loads badge inside aggressive reset stylesheet.
- [Risk] Snippets in the wild go stale after restyle → Mitigation: snippet header comment carries version + docs URL; hosted-CSS option documented for auto-update seekers.
- [Risk] `utm_source` injection (`"><script>`) → Mitigation: allowlist sanitizer + unit tests; value is URL-encoded via `URLSearchParams`.
- [Risk] Dark-theme contrast drift → Mitigation: tokens fixed to pre-checked pairs (AA ≥ 4.5:1 body, 3:1 focus ring); Playwright + axe check on both themes blocks merge on failure.
- Trade-off: text-only badge is less flashy than logo version → accepted: zero-asset = zero breakage; logo-mark deferred to follow-up.

## Migration Plan

1. Additive-only deploy: new `public/badge/*`, new components/pages/locales, sitemap picks up new routes automatically.
2. No DB, no env, no redirect. Rollback = revert commit; already-pasted third-party snippets keep working (they are self-contained).
3. Post-deploy: open `rainbow-triangle` follow-up (out of scope here) to point its footer link at the canonical URL.

## Open Questions

- None blocking. Deferred: logo-mark variant and per-client click analytics dashboard — explicitly out of scope for this change.
