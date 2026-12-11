/** Sends an event to Google Analytics 4 when it is turned on (NEXT_PUBLIC_GA_ID). Safe to call anywhere in the browser. */
export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", event, params);
}
