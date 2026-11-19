# Traffic truth board — data access & attribution

## 1. Read-only Umami fetch (task 1.1)

- Host: `https://da.chrislabs.net`
- Website id: `5ac62934-68fe-4b25-8ba4-b566b1c35ecd` (`mx.com.crowsystems`)
- Auth: `Authorization: Bearer $UMAMI_API_KEY` (never committed; export locally only).
- Window: `startAt`/`endAt` in ms epoch. Default trailing 30 days.
- Endpoints used (all GET, read-only):
  - `/api/websites/{id}/stats?startAt=&endAt=` → pageviews, visitors, visits, bounces, totaltime
  - `/api/websites/{id}/pageviews?startAt=&endAt=&unit=day` → per-day pageviews/sessions
  - `/api/websites/{id}/metrics?startAt=&endAt=&type={device,browser,os,country,referrer,event}` → splits + funnel events
- Verified: manual 30d pull returns stats (30 visits / 21 bounces / 133s) + device/country/referrer/event metrics.

## 2. Human-vs-bot heuristic (task 1.2, single definition)

Defined once in `scripts/umami-truth-board.mjs` (`BOT_COUNTRIES`, `isBotLike`):

- **Suspected-bot**: desktop/laptop device AND country outside {MX, US} AND zero engagement events AND ~0s implied duration.
- **Likely-human**: any engagement event (`stats-section-visible`, `service-tech-pill`, `whatsapp-open`, `whatsapp-send`, `hero-*`, `cta-banner-*`) OR (MX/US geography with >0s duration).
- Events override geography: an engaged visit is human even from a distant country.
- Verified against last-30d sample: laptop 20/23 + HK/SG/DE/CN/NL presence + 0 contact events → majority suspected-bot; 8× `stats-section-visible` + 12× `service-tech-pill` → ~8–10 likely-human. Heuristic reproduces this split.

## 3. Attribution convention (tasks 3.1 / 3.2)

| Placement | Share URL | How source is recognized |
|---|---|---|
| Generic / bare domain | `https://crowsystems.com.mx/` | Unattributed-direct (baseline) |
| LinkedIn bio/posts | `https://crowsystems.com.mx/?utm_source=linkedin&utm_medium=social` | UTM |
| WhatsApp share | bare domain + wa.me chat text below | Incoming message text |
| GBP profile | `https://crowsystems.com.mx/` (clean, NO UTM yet) | GBP dashboard clicks |
| Old site banner | `https://crowsystems.com.mx/?utm_source=github&utm_medium=referral` | UTM |

WhatsApp prefilled texts (number `526645492359`):

- Generic ES: `Hola, quiero que mi negocio funcione mejor sin sorpresas: más clientes, menos errores y dormir tranquilo. ¿Me pueden ayudar?`
- GBP: `Hola, los encontré en Google. Quiero una revisión de la tecnología de mi negocio: qué está en riesgo y qué conviene arreglar primero. ¿Me pueden ayudar?`
- LinkedIn: `Hola, vi su perfil en LinkedIn. Me interesa que mis sistemas dejen de dar problemas y que el equipo trabaje sin trabas. ¿Conversamos?`

Full `wa.me` URLs verified (wa.me/<e164> + `?text=` URL-encoded; opens chat with exact text).

### Canonical caveat (task 3.2)

`src/components/layout/SEO.astro:38` sets `<link rel="canonical" href={Astro.url} />` — the raw URL **including** query string. Until that is fixed to strip tracking params, every UTM variant looks like a separate canonical page and splits SEO signal. Therefore: GBP appointment/website link stays clean (no UTM); UTM rollout for indexed URLs waits on the canonical fix (separate change).
