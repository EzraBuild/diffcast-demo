const WINDOW_MS = 60_000;
const MAX_FAILURES = 5;

const failures = new Map<string, number[]>();

const recent = (user: string, now: number) =>
  (failures.get(user) ?? []).filter((t) => now - t < WINDOW_MS);

/** Seconds until this user may try again, or 0 when they may try now. */
export function waitTime(user: string, now = Date.now()): number {
  const list = recent(user, now);
  const oldest = list.at(-MAX_FAILURES);
  return oldest === undefined ? 0 : Math.ceil((oldest + WINDOW_MS - now) / 1000);
}

export function recordFailure(user: string, now = Date.now()): void {
  failures.set(user, [...recent(user, now), now]);
}

export function clearFailures(user: string): void {
  failures.delete(user);
}
