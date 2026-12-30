import type { Page } from '@playwright/test';

export async function clearDrafts(page: Page) {
  await page.evaluate(async () => {
    localStorage.clear();
    const req = indexedDB.deleteDatabase('cs-drafts');
    await new Promise((resolve) => {
      req.onsuccess = req.onerror = req.onblocked = resolve;
    });
  });
}

// Astro sets `client-render-time` only after the island's client module loads
// and its hydrator finishes (`ssr` is removed even on failure). Waiting on that
// attribute avoids passing while the SSR HTML rendered but hydration failed
// (e.g. 504 Outdated Optimize Dep).
export async function waitForHydration(page: Page, timeout = 20_000) {
  let rejectOnError: ((err: Error) => void) | undefined;
  const hydrationFailed = new Promise<never>((_resolve, reject) => {
    rejectOnError = reject;
  });
  const onConsole = (msg: { type: () => string; text: () => string }) => {
    if (msg.type() === 'error' && msg.text().includes('[astro-island] Error hydrating')) {
      rejectOnError?.(new Error(`Island failed to hydrate: ${msg.text()}`));
    }
  };
  page.on('console', onConsole);

  const hydrated = page.waitForFunction(
    () => {
      const islands = document.querySelectorAll('astro-island[client-render-time]');
      return Array.from(islands).some((island) => {
        const url = island.getAttribute('component-url') ?? '';
        return url.includes('ConsultingForm') || url.includes('ContactForm');
      });
    },
    undefined,
    { timeout },
  );

  try {
    await Promise.race([hydrated, hydrationFailed]);
  } finally {
    page.off('console', onConsole);
    // Prevent unhandled rejections from the losing branch of the race.
    void hydrated.catch(() => {});
    void hydrationFailed.catch(() => {});
  }
}
