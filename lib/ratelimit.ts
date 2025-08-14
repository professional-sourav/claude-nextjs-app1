const WINDOW_MS = 60_000; // 1 minute
const MAX_HITS = 10;

const store = new Map<string, { count: number; ts: number }>();

export function isRateLimited(key: string) {
  const now = Date.now();
  const entry = store.get(key);
  if (!entry || now - entry.ts > WINDOW_MS) {
    store.set(key, { count: 1, ts: now });
    return false;
  }
  if (entry.count >= MAX_HITS) return true;
  entry.count += 1;
  return false;
}
