import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { clearAudio, loadAudio, saveAudio } from "./audio-draft";

interface StoredRecord {
  savedAt: number;
  blob: Blob;
  duration?: number;
}

function createIndexedDbFake() {
  const stores = new Map<string, Map<string, StoredRecord>>();
  let failNextOpen = false;

  const open = vi.fn(() => {
    const req = {
      result: undefined as IDBDatabase | undefined,
      onupgradeneeded: null as (() => void) | null,
      onsuccess: null as (() => void) | null,
      onerror: null as (() => void) | null,
      error: null as unknown,
    };
    queueMicrotask(() => {
      if (failNextOpen) {
        req.error = new Error("IndexedDB unavailable");
        req.onerror?.();
        return;
      }
      req.result = {
        objectStoreNames: { contains: (name: string) => stores.has(name) },
        createObjectStore: (name: string) => stores.set(name, new Map()),
        transaction: (_name: string, _mode: IDBTransactionMode) => ({
          objectStore: (name: string) => {
            const data = stores.get(name);
            return {
              put: (value: StoredRecord, key: string) => {
                const opReq = {
                  result: undefined as unknown,
                  onsuccess: null as (() => void) | null,
                  onerror: null as (() => void) | null,
                  error: null as unknown,
                };
                queueMicrotask(() => {
                  data?.set(key, value);
                  opReq.onsuccess?.();
                });
                return opReq;
              },
              get: (key: string) => {
                const opReq = {
                  result: undefined as StoredRecord | undefined,
                  onsuccess: null as (() => void) | null,
                  onerror: null as (() => void) | null,
                  error: null as unknown,
                };
                queueMicrotask(() => {
                  opReq.result = data?.get(key);
                  opReq.onsuccess?.();
                });
                return opReq;
              },
              delete: (key: string) => {
                const opReq = {
                  result: undefined as unknown,
                  onsuccess: null as (() => void) | null,
                  onerror: null as (() => void) | null,
                  error: null as unknown,
                };
                queueMicrotask(() => {
                  data?.delete(key);
                  opReq.onsuccess?.();
                });
                return opReq;
              },
            };
          },
        }),
        close: () => {},
      } as unknown as IDBDatabase;
      req.onupgradeneeded?.();
      req.onsuccess?.();
    });
    return req as unknown as IDBOpenDBRequest;
  });

  return {
    open,
    failOpen: () => {
      failNextOpen = true;
    },
    reset: () => {
      failNextOpen = false;
      stores.clear();
    },
  };
}

const fake = createIndexedDbFake();

describe("audio-draft", () => {
  beforeEach(() => {
    fake.reset();
    vi.stubGlobal("indexedDB", { open: fake.open });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("saves and restores a blob with its duration", async () => {
    const bytes = new Uint8Array([1, 2, 3, 4]);
    const blob = new Blob([bytes], { type: "audio/webm" });

    await saveAudio("consulting-draft", blob, 17);
    const loaded = await loadAudio("consulting-draft");

    expect(loaded.duration).toBe(17);
    expect(loaded.blob).not.toBeNull();
    expect(loaded.blob?.type).toBe("audio/webm");
    expect(Array.from(new Uint8Array(await loaded.blob!.arrayBuffer()))).toEqual([1, 2, 3, 4]);
  });

  it("restores with zero duration when duration is absent", async () => {
    await saveAudio("consulting-draft", new Blob(["audio"], { type: "audio/wav" }));
    const loaded = await loadAudio("consulting-draft");

    expect(loaded.duration).toBe(0);
    expect(await loaded.blob?.text()).toBe("audio");
  });

  it("clears a stored draft", async () => {
    await saveAudio("consulting-draft", new Blob(["audio"], { type: "audio/webm" }), 5);
    await clearAudio("consulting-draft");

    expect(await loadAudio("consulting-draft")).toEqual({ blob: null, duration: 0 });
  });

  it("returns an empty result when no draft exists", async () => {
    expect(await loadAudio("missing")).toEqual({ blob: null, duration: 0 });
  });

  it("does not throw when storage is unavailable", async () => {
    vi.stubGlobal("indexedDB", undefined);
    await expect(saveAudio("consulting-draft", new Blob(["a"]), 3)).resolves.toBeUndefined();
    await expect(clearAudio("consulting-draft")).resolves.toBeUndefined();
    expect(await loadAudio("consulting-draft")).toEqual({ blob: null, duration: 0 });

    fake.failOpen();
    vi.stubGlobal("indexedDB", { open: fake.open });
    await expect(saveAudio("consulting-draft", new Blob(["a"]), 3)).resolves.toBeUndefined();
    expect(await loadAudio("consulting-draft")).toEqual({ blob: null, duration: 0 });
  });
});
