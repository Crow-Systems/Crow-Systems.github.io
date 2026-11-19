// Umami truth board — read-only report generator (tasks 2.1/2.2/2.3).
// Usage: UMAMI_API_KEY=... node scripts/umami-truth-board.mjs [--days 30]
// No secrets in repo; key comes from env only.
const HOST = process.env.UMAMI_HOST ?? "https://da.chrislabs.net";
const SITE_ID =
  process.env.UMAMI_WEBSITE_ID ?? "5ac62934-68fe-4b25-8ba4-b566b1c35ecd";
const KEY = process.env.UMAMI_API_KEY;
const CONFIDENCE_MIN_VISITS = 100;
const HUMAN_COUNTRIES = new Set(["MX", "US"]);
const BOT_COUNTRIES = new Set(["HK", "SG", "DE", "CN", "NL"]);
const ENGAGEMENT_EVENTS = new Set([
  "stats-section-visible",
  "service-tech-pill",
  "whatsapp-open",
  "whatsapp-send",
  "mobile-menu-toggle",
]);
const CONTACT_EVENTS = new Set(["whatsapp-open", "whatsapp-send"]);

const days = Number(process.argv.find((a) => a.startsWith("--days="))?.split("=")[1] ?? 30);
if (!KEY) {
  console.error("ERROR: UMAMI_API_KEY env var is required (Bearer token). Refusing to run.");
  process.exit(2);
}

const endAt = Date.now();
const startAt = endAt - days * 24 * 3600 * 1000;
const h = { Authorization: `Bearer ${KEY}` };
async function get(path) {
  const res = await fetch(`${HOST}${path}`, { headers: h });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Umami ${path} -> HTTP ${res.status} ${body.slice(0, 200)}`);
  }
  return res.json();
}

let stats, metrics = {};
try {
  stats = await get(`/api/websites/${SITE_ID}/stats?startAt=${startAt}&endAt=${endAt}`);
  for (const t of ["device", "country", "referrer", "event"]) {
    try {
      metrics[t] = await get(
        `/api/websites/${SITE_ID}/metrics?startAt=${startAt}&endAt=${endAt}&type=${t}`,
      );
    } catch (e) {
      metrics[t] = { _error: String(e.message ?? e) };
    }
  }
} catch (e) {
  console.error(`ERROR: Umami fetch failed: ${e.message}. No partial board published.`);
  process.exit(1);
}

const visits = stats.visits ?? 0;
const bounces = stats.bounces ?? 0;
const avg = visits ? (stats.totaltime ?? 0) / visits : 0;
const bounceRate = visits ? (bounces / visits) * 100 : 0;
const byName = (arr) => Object.fromEntries((Array.isArray(arr) ? arr : []).map((m) => [m.x, m.y]));
const devices = byName(metrics.device);
const countries = byName(metrics.country);
const events = byName(metrics.event);
const laptop = devices.laptop ?? 0;
const farCountry = Object.entries(countries)
  .filter(([c]) => BOT_COUNTRIES.has(c))
  .reduce((s, [, y]) => s + y, 0);
const engaged = Object.entries(events)
  .filter(([e]) => ENGAGEMENT_EVENTS.has(e))
  .reduce((s, [, y]) => s + y, 0);
const contacts = Object.entries(events)
  .filter(([e]) => CONTACT_EVENTS.has(e))
  .reduce((s, [, y]) => s + y, 0);
const scrolled = events["stats-section-visible"] ?? 0;
const pills = events["service-tech-pill"] ?? 0;
// Heuristic (single definition — see docs/traffic-attribution.md):
// suspected bots ≈ far-country + laptop + zero-engagement residue; humans ≈ engaged visits.
const likelyHuman = Math.max(scrolled, pills > 0 ? Math.ceil(pills / 2) : 0, engaged > 0 ? 1 : 0);
const suspectedBot = Math.max(0, visits - likelyHuman);

const lines = [
  `# Traffic truth board — last ${days}d`,
  ``,
  `visits ${visits} | pageviews ${stats.pageviews ?? 0} | visitors ${stats.visitors ?? 0} | bounce ${bounceRate.toFixed(0)}% | avg ${avg.toFixed(1)}s`,
  `suspected bots ~${suspectedBot} | likely humans ~${likelyHuman} | contact attempts ${contacts}`,
  ...(visits < CONFIDENCE_MIN_VISITS
    ? [
        ``,
        `> LOW CONFIDENCE: n=${visits} < ${CONFIDENCE_MIN_VISITS}. Read event counts, not rates.`,
      ]
    : []),
  ``,
  `## Funnel (humans)`,
  `landing ${visits} -> scroll ${scrolled} -> pill tap ${pills} -> contact ${contacts}`,
  ``,
  `## Splits`,
  `devices: ${JSON.stringify(devices)}`,
  `countries: ${JSON.stringify(countries)}`,
  `referrers: ${JSON.stringify(byName(metrics.referrer))}`,
  `events: ${JSON.stringify(events)}`,
  ...(metrics.device?._error || metrics.event?._error
    ? [`metrics w/ errors: ${JSON.stringify(Object.fromEntries(Object.entries(metrics).filter(([, v]) => v?._error)))}`]
    : []),
];
console.log(lines.join("\n"));
