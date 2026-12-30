# Tasks

## 1. Data access

- [x] 1.1 Document Umami read-only fetch (host, website id, Bearer env var, endpoints: stats/pageviews/metrics) and verify one manual 30d pull returns stats + events.
- [x] 1.2 Define suspected-bot vs likely-human heuristic thresholds in one place and verify against last-30d sample (bots bucket ≈ laptop + distant country + 0 events).

## 2. Board generation

- [x] 2.1 Implement report generator (local script, no secrets in repo) emitting truth snapshot + funnel + source/page splits; verify output matches hand-checked Umami numbers for one window.
- [x] 2.2 Add low-confidence notice when visits < 100 and verify it renders on current data.
- [x] 2.3 Verify API-failure path: bad key/unreachable host yields clear error, no partial board published.

## 3. Attribution convention

- [x] 3.1 Publish UTM + wa.me-text convention table (placements: GBP/LinkedIn/generic/githublink) and verify each sample URL/text resolves to the intended chat or page.
- [x] 3.2 Record canonical-query-string caveat (GBP link stays clean until canonical fix) and verify note references SEO.astro:38.
