export const BADGE_VERSION = "1.0.0";
export const BADGE_DOCS_URL = "https://crowsystems.com.mx/powered-by";
export const BADGE_CANONICAL_BASE = "https://crowsystems.com.mx/";
export const BADGE_DEFAULT_SOURCE = "client-site";
export const BADGE_MAX_CSS_BYTES = 3072;

export type BadgeTheme = "light" | "dark";
export type BadgeDensity = "default" | "compact";
export type BadgeLang = "en" | "es";

export interface BadgeOptions {
  theme?: BadgeTheme;
  density?: BadgeDensity;
  lang?: BadgeLang;
  source?: string;
}

const UTM_SOURCE_PATTERN = /^[a-z0-9-]{1,40}$/;

export function sanitizeUtmSource(input: unknown): string {
  if (typeof input !== "string") return BADGE_DEFAULT_SOURCE;
  const normalized = input
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  if (!UTM_SOURCE_PATTERN.test(normalized)) return BADGE_DEFAULT_SOURCE;
  return normalized;
}

export function normalizeBadgeOptions(
  options: BadgeOptions = {},
): Required<BadgeOptions> {
  const theme: BadgeTheme = options.theme === "dark" ? "dark" : "light";
  const density: BadgeDensity =
    options.density === "compact" ? "compact" : "default";
  const lang: BadgeLang = options.lang === "es" ? "es" : "en";
  return { theme, density, lang, source: sanitizeUtmSource(options.source) };
}

export function buildBadgeHref(source?: unknown): string {
  const clean = sanitizeUtmSource(source);
  const params = new URLSearchParams({
    utm_source: clean,
    utm_medium: "badge",
    utm_campaign: "powered-by",
  });
  return `${BADGE_CANONICAL_BASE}?${params.toString()}`;
}

export function getBadgeLabel(lang: BadgeLang): string {
  return lang === "es" ? "con tecnología de" : "powered by";
}

export const BADGE_CSS = `.cs-powered-by{box-sizing:border-box;display:inline-flex;align-items:center;gap:.35em;min-height:44px;padding:12px 16px;margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Inter,Arial,sans-serif;font-size:12px;line-height:1.4;letter-spacing:.08em;color:#1e293b;background-color:transparent;border:1px solid #cbd5e1;border-radius:999px;text-decoration:none;white-space:nowrap}
.cs-powered-by strong{font-weight:700;letter-spacing:.08em}
.cs-powered-by:hover{color:#1d4ed8;border-color:#1d4ed8;background-color:#eff6ff}
.cs-powered-by:focus-visible{outline:2px solid #1d4ed8;outline-offset:2px}
.cs-powered-by[data-cs-theme="dark"]{color:#e2e8f0;border-color:#475569;background-color:transparent}
.cs-powered-by[data-cs-theme="dark"]:hover{color:#fff;border-color:#93c5fd;background-color:#1e3a8a}
.cs-powered-by[data-cs-theme="dark"]:focus-visible{outline-color:#93c5fd}
.cs-powered-by[data-cs-density="compact"]{padding:10px 12px;font-size:11px}`;

export function buildBadgeAnchor(options: BadgeOptions = {}): string {
  const { theme, density, lang, source } = normalizeBadgeOptions(options);
  const href = buildBadgeHref(source).replace(/&/g, "&amp;");
  const label = getBadgeLabel(lang);
  const attrs = [
    `class="cs-powered-by"`,
    `href="${href}"`,
    `target="_blank"`,
    `rel="noopener noreferrer"`,
    `data-umami-event="powered-by-badge-click"`,
    `data-cs-theme="${theme}"`,
    `data-cs-density="${density}"`,
    `lang="${lang}"`,
  ].join(" ");
  return `<a ${attrs}><span>${label}</span>&nbsp;<strong>CROW SYSTEMS</strong></a>`;
}

export function buildBadgeSnippet(options: BadgeOptions = {}): string {
  const anchor = buildBadgeAnchor(options);
  return `<!-- Powered by CROW SYSTEMS v${BADGE_VERSION} — ${BADGE_DOCS_URL} -->\n<style>${BADGE_CSS}</style>\n${anchor}`;
}

export function buildReactExample(options: BadgeOptions = {}): string {
  const { theme, density, lang, source } = normalizeBadgeOptions(options);
  const href = buildBadgeHref(source);
  const label = getBadgeLabel(lang);
  return `<a className="cs-powered-by" href="${href}" target="_blank" rel="noopener noreferrer" data-umami-event="powered-by-badge-click" data-cs-theme="${theme}" data-cs-density="${density}" lang="${lang}"><span>${label}</span>&nbsp;<strong>CROW SYSTEMS</strong></a>`;
}

export function buildAstroExample(options: BadgeOptions = {}): string {
  return buildBadgeAnchor(options);
}
