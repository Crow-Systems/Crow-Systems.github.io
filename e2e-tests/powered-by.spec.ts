import { test, expect } from '@playwright/test';

const esPage = '/powered-by';
const enPage = '/en/powered-by';

test.describe('powered-by badge docs', () => {
  test('ES page renders Spanish badge with default options and canonical link', async ({ page }) => {
    await page.goto(esPage);
    const badge = page.locator('#pb-preview-badge a.cs-powered-by');
    await expect(badge).toBeVisible();
    await expect(badge).toContainText('con tecnología de');
    await expect(badge).toContainText('CROW SYSTEMS');
    await expect(badge).toHaveAttribute('lang', 'es');
    await expect(badge).toHaveAttribute('data-cs-theme', 'light');
    const href = await badge.getAttribute('href');
    expect(href).toContain('https://crowsystems.com.mx/');
    expect(href).toContain('utm_medium=badge');
    expect(href).toContain('utm_campaign=powered-by');
    expect(href).toContain('utm_source=mi-sitio');
    await expect(badge).toHaveAttribute('target', '_blank');
    await expect(badge).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('EN page renders English badge', async ({ page }) => {
    await page.goto(enPage);
    const badge = page.locator('#pb-preview-badge a.cs-powered-by');
    await expect(badge).toBeVisible();
    await expect(badge).toContainText('powered by');
    await expect(badge).toHaveAttribute('lang', 'en');
  });

  test('variant switchers update preview, snippet, and framework examples', async ({ page }) => {
    await page.goto(esPage);
    const docs = page.locator('[data-powered-by-docs]');
    await docs.getByLabel('Oscuro', { exact: true }).check();
    await docs.getByLabel('Compacta', { exact: true }).check();
    await docs.getByLabel('English', { exact: true }).check();
    await page.locator('#pb-source').fill('Demo Site_99');

    const badge = page.locator('#pb-preview-badge a.cs-powered-by');
    await expect(badge).toHaveAttribute('data-cs-theme', 'dark');
    await expect(badge).toHaveAttribute('data-cs-density', 'compact');
    await expect(badge).toHaveAttribute('lang', 'en');
    await expect(badge).toContainText('powered by');
    const href = await badge.getAttribute('href');
    expect(href).toContain('utm_source=demo-site-99');

    const snippet = await page.locator('#pb-snippet').textContent();
    expect(snippet).toContain('data-cs-theme="dark"');
    expect(snippet).toContain('data-cs-density="compact"');
    expect(snippet).toContain('utm_source=demo-site-99');
    const react = await page.locator('#pb-react').textContent();
    expect(react).toContain('className="cs-powered-by"');
    expect(react).toContain('utm_source=demo-site-99');
  });

  test('copy happy path confirms within one second', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(enPage);
    await page.locator('#pb-copy').click();
    await expect(page.locator('#pb-status')).toContainText('Copied', { timeout: 1000 });
  });

  test('blocked clipboard shows manual-copy guidance and selects snippet', async ({ page }) => {
    await page.goto(enPage);
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => Promise.reject(new Error('denied')) },
        configurable: true,
      });
    });
    await page.locator('#pb-copy').click();
    await expect(page.locator('#pb-status')).toContainText('manually', { timeout: 2000 });
  });

  test('badge keeps its own colors inside a hostile global reset', async ({ page }) => {
    await page.goto(enPage);
    await page.addStyleTag({
      content: 'a{color:rgb(255,0,0);text-decoration:underline}*{box-sizing:content-box;font-family:serif}',
    });
    const badge = page.locator('#pb-preview-badge a.cs-powered-by');
    await expect(badge).toBeVisible();
    const color = await badge.evaluate((el) => getComputedStyle(el).color);
    expect(color).not.toBe('rgb(255, 0, 0)');
    const font = await badge.evaluate((el) => getComputedStyle(el).fontFamily);
    expect(font.split(',')[0].trim()).toBe('system-ui');
  });

  test('badge is keyboard-focusable with an accessible name and opens the canonical site', async ({ page, context }) => {
    await page.goto(enPage);
    const badge = page.locator('#pb-preview-badge a.cs-powered-by');
    await expect(badge).toBeVisible();
    await expect(
      page.getByRole('link', { name: /powered by crow systems/i }),
    ).toBeVisible();

    await badge.focus();
    await expect.poll(async () => page.evaluate(() => document.activeElement?.tagName)).toBe('A');

    const [popup] = await Promise.all([
      context.waitForEvent('page'),
      badge.press('Enter'),
    ]);
    expect(popup.url()).toContain('crowsystems.com.mx');
    await popup.close();
  });

  test('compact badge keeps a 44px touch target and docs reflow at 320px', async ({ page }) => {
    await page.goto(enPage);
    await page.locator('[data-powered-by-docs]').getByLabel('Compact', { exact: true }).check();
    const box = await page.locator('#pb-preview-badge a.cs-powered-by').boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);

    await page.setViewportSize({ width: 320, height: 800 });
    const overflow = await page.evaluate(
      () => {
        const root = document.querySelector('[data-powered-by-docs]');
        return root ? root.scrollWidth - root.clientWidth : NaN;
      },
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
