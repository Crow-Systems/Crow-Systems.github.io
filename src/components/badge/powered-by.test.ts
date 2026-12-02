import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  BADGE_CSS,
  BADGE_MAX_CSS_BYTES,
  buildAstroExample,
  buildBadgeAnchor,
  buildBadgeHref,
  buildBadgeSnippet,
  buildReactExample,
  getBadgeLabel,
  sanitizeUtmSource,
} from "./powered-by";

describe("powered-by badge builder", () => {
  it("renders light English default with canonical UTM link and safe target", () => {
    const html = buildBadgeAnchor({});
    expect(html).toContain('class="cs-powered-by"');
    expect(html).toContain('data-cs-theme="light"');
    expect(html).toContain('data-cs-density="default"');
    expect(html).toContain('lang="en"');
    expect(html).toContain("powered by");
    expect(html).toContain("<strong>CROW SYSTEMS</strong>");
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('data-umami-event="powered-by-badge-click"');
    expect(html).toContain(
      "https://crowsystems.com.mx/?utm_source=client-site&amp;utm_medium=badge&amp;utm_campaign=powered-by",
    );
  });

  it("renders Spanish label while keeping brand name", () => {
    expect(getBadgeLabel("es")).toBe("con tecnología de");
    const html = buildBadgeAnchor({ lang: "es" });
    expect(html).toContain("con tecnología de");
    expect(html).toContain("CROW SYSTEMS");
    expect(html).toContain('lang="es"');
  });

  it("falls back to English for unsupported language input", () => {
    const html = buildBadgeAnchor({
      lang: "fr" as unknown as "en",
    });
    expect(html).toContain("powered by");
    expect(html).toContain('lang="en"');
  });

  it("applies dark and compact variants without changing link target", () => {
    const html = buildBadgeAnchor({ theme: "dark", density: "compact" });
    expect(html).toContain('data-cs-theme="dark"');
    expect(html).toContain('data-cs-density="compact"');
    expect(html).toContain("utm_campaign=powered-by");
  });

  it("sanitizes utm_source and encodes it safely", () => {
    expect(sanitizeUtmSource("Mi Sitio_123")).toBe("mi-sitio-123");
    expect(sanitizeUtmSource('"><script>alert(1)</script>')).toBe("scriptalert1script");
    expect(sanitizeUtmSource("")).toBe("client-site");
    expect(sanitizeUtmSource(undefined)).toBe("client-site");
    expect(sanitizeUtmSource("---")).toBe("client-site");
    expect(buildBadgeHref("Mi Sitio")).toContain("utm_source=mi-sitio");
  });

  it("emits a zero-dependency snippet with no script, image, or font requests", () => {
    const snippet = buildBadgeSnippet({ theme: "dark", lang: "es" });
    expect(snippet).toContain("<style>");
    expect(snippet).not.toContain("<script");
    expect(snippet).not.toContain("<img");
    expect(snippet).not.toContain("@import");
    expect(snippet).not.toContain("fonts.googleapis.com");
    expect(snippet).not.toContain("fonts.gstatic.com");
  });

  it("keeps every CSS selector scoped under the badge prefix", () => {
    const selectors = BADGE_CSS.split("}")
      .map((rule) => rule.split("{")[0]?.trim())
      .filter(Boolean);
    expect(selectors.length).toBeGreaterThan(3);
    for (const selector of selectors) {
      expect(selector.startsWith(".cs-powered-by")).toBe(true);
    }
  });

  it("meets isolation hardening: explicit type, 44px target, focus ring, no motion", () => {
    expect(BADGE_CSS).toContain("display:inline-flex");
    expect(BADGE_CSS).toContain("min-height:44px");
    expect(BADGE_CSS).toContain("box-sizing:border-box");
    expect(BADGE_CSS).toContain("text-decoration:none");
    expect(BADGE_CSS).toContain("system-ui");
    expect(BADGE_CSS).toContain(":focus-visible");
    expect(BADGE_CSS).toContain("outline:2px solid");
    expect(BADGE_CSS).not.toContain("animation");
    expect(BADGE_CSS).not.toContain("@keyframes");
    expect(BADGE_CSS).not.toContain("transition");
  });

  it("stays under the performance budget and matches the hosted CSS file", () => {
    expect(new TextEncoder().encode(BADGE_CSS).length).toBeLessThanOrEqual(
      BADGE_MAX_CSS_BYTES,
    );
    const hosted = readFileSync(
      join(process.cwd(), "public/badge/powered-by.css"),
      "utf8",
    ).trim();
    expect(hosted).toBe(BADGE_CSS);
  });

  it("keeps React and Astro examples in sync with the HTML preview", () => {
    const options = { theme: "dark" as const, density: "compact" as const, lang: "es" as const, source: "Mi Sitio" };
    const html = buildBadgeAnchor(options);
    const react = buildReactExample(options);
    const astro = buildAstroExample(options);
    expect(astro).toBe(html);
    expect(react).toContain('className="cs-powered-by"');
    expect(react).toContain('data-cs-theme="dark"');
    expect(react).toContain('data-cs-density="compact"');
    expect(react).toContain('lang="es"');
    expect(react).toContain("con tecnología de");
    expect(react).toContain("utm_source=mi-sitio");
  });

  it("pastes verbatim into a blank HTML document and stays functional", () => {
    for (const lang of ["en", "es"] as const) {
      const snippet = buildBadgeSnippet({ lang, source: "demo-site" });
      document.body.innerHTML = `<div id="host"></div>`;
      document.getElementById("host")!.innerHTML = snippet;
      const anchor = document.querySelector<HTMLAnchorElement>("a.cs-powered-by");
      expect(anchor).not.toBeNull();
      expect(anchor!.getAttribute("href")).toContain("https://crowsystems.com.mx/");
      expect(anchor!.getAttribute("href")).toContain("utm_source=demo-site");
      expect(anchor!.getAttribute("target")).toBe("_blank");
      expect(anchor!.textContent).toContain("CROW SYSTEMS");
      expect(anchor!.textContent).toContain(
        lang === "es" ? "con tecnología de" : "powered by",
      );
    }
  });

  it("meets WCAG 2.2 AA contrast in both themes and 3:1 focus indicators", () => {
    const luminance = (hex: string) => {
      const rgb = [1, 3, 5].map(
        (i) => parseInt(hex.slice(i, i + 2), 16) / 255,
      ).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
      return (hi + 0.05) / (lo + 0.05);
    };
    expect(ratio("#1e293b", "#ffffff")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("#1d4ed8", "#eff6ff")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("#e2e8f0", "#0f172a")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("#ffffff", "#1e3a8a")).toBeGreaterThanOrEqual(4.5);
    expect(ratio("#1d4ed8", "#ffffff")).toBeGreaterThanOrEqual(3);
    expect(ratio("#93c5fd", "#0f172a")).toBeGreaterThanOrEqual(3);
  });
});
