import { test, expect, type Page } from '@playwright/test';
import { clearDrafts, waitForHydration } from './helpers';

const RECORD_TOGGLE = '[data-umami-event="audio-recorder-toggle"]';
const DELETE_TOGGLE = '[data-umami-event="audio-recorder-delete"]';
const SUBMIT = '[data-umami-event="consulting-form-submit"]';
const AUDIO_UPLOAD = '**/audio/upload';

async function openCleanConsultingPage(page: Page) {
  await page.goto('/consultoria/');
  await clearDrafts(page);
  await page.goto('/consultoria/');
  await waitForHydration(page);
}

async function recordShortClip(page: Page) {
  await page.click(RECORD_TOGGLE);
  await page.waitForTimeout(2_000);
  await page.click(RECORD_TOGGLE);
}

async function fillIdentity(page: Page) {
  await page.fill('#cf-name', `E2E Audio Upload ${Date.now()}`);
  await page.fill('#cf-phone', '+52 55 1234 5678');
}

// true once the audio draft is actually written to IndexedDB
async function audioDraftSaved(page: Page) {
  return page.evaluate(async () => {
    const db = await new Promise<IDBDatabase | null>((resolve) => {
      const req = indexedDB.open('cs-drafts', 1);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    if (!db) return false;
    try {
      return await new Promise<boolean>((resolve) => {
        const req = db
          .transaction('audio', 'readonly')
          .objectStore('audio')
          .get('consulting-draft');
        req.onsuccess = () => {
          const rec: { blob?: Blob } | undefined = req.result;
          resolve(Boolean(rec?.blob && rec.blob.size > 0));
        };
        req.onerror = () => resolve(false);
      });
    } finally {
      db.close();
    }
  });
}

test('mocked audio upload succeeds, shows status and resets recorder @chromium-only', async ({
  page,
}) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (err) => pageErrors.push(err.message));

  await openCleanConsultingPage(page);
  await fillIdentity(page);
  await recordShortClip(page);

  let uploadCount = 0;
  await page.route(AUDIO_UPLOAD, (route) => {
    uploadCount += 1;
    void route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true }),
    });
  });

  await page.click(SUBMIT);

  await expect(page.locator('[role="status"]')).toContainText('Tu audio ha sido enviado');
  expect(uploadCount).toBe(1);
  await expect(page.locator('#cf-name')).toHaveValue('');
  await expect.poll(() => audioDraftSaved(page)).toBe(false);
  expect(await page.evaluate(() => localStorage.getItem('consulting-draft'))).toBeNull();
  // Recorder reset: no stored blob, so delete shows the "nothing to delete" feedback
  await page.click(DELETE_TOGGLE);
  await expect(page.locator('[role="alert"]')).toContainText('No hay nada que eliminar.');
  expect(pageErrors).toEqual([]);
});

for (const [errorKey, expectedMessage] of [
  ['SERVER_UPLOAD_TOO_LARGE', 'El archivo de audio es demasiado grande. Intenta una grabación más corta.'],
  ['SERVER_INVALID_FORMAT', 'Formato de archivo no válido. Utiliza un formato compatible.'],
  ['SERVER_UPLOAD_FAILED', 'Error al subir el audio. Verifica tu conexión e inténtalo de nuevo.'],
] as const) {
  test(`mapped upload error ${errorKey} shows localized alert and keeps recording @chromium-only`, async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await openCleanConsultingPage(page);
    const name = `E2E Audio Error ${Date.now()}`;
    await page.fill('#cf-name', name);
    await page.fill('#cf-phone', '+52 55 1234 5678');
    await recordShortClip(page);

    await page.route(AUDIO_UPLOAD, (route) =>
      route.fulfill({
        status: 422,
        contentType: 'application/json',
        body: JSON.stringify({ success: false, errorKey }),
      }),
    );

    await page.click(SUBMIT);

    await expect(page.locator('[role="alert"]')).toContainText(expectedMessage);
    // Identity fields and recorded blob are retained for retry
    await expect(page.locator('#cf-name')).toHaveValue(name);
    await page.click(DELETE_TOGGLE);
    await expect(page.locator('[role="alertdialog"]')).toBeVisible();
    await page.keyboard.press('Escape');
    expect(pageErrors).toEqual([]);
  });
}
