const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";

export type AnalyticsPropertyValue = string | number | boolean;
export type AnalyticsProperties = Record<string, AnalyticsPropertyValue>;

let initialized = false;
let initPromise: Promise<void> | null = null;

function isLocalHostname(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    hostname.endsWith(".localhost")
  );
}

/** True when PostHog should load and send events (browser production with key). */
export function isAnalyticsEnabled(): boolean {
  if (typeof window === "undefined") return false;
  if (import.meta.env.DEV) return false;
  if (import.meta.env.MODE === "test") return false;
  if (isLocalHostname(window.location.hostname)) return false;
  const key = import.meta.env.VITE_POSTHOG_KEY;
  return typeof key === "string" && key.length > 0;
}

async function initAnalyticsAsync(): Promise<void> {
  if (initialized || !isAnalyticsEnabled()) return;
  if (initPromise) {
    await initPromise;
    return;
  }

  initPromise = (async () => {
    const key = import.meta.env.VITE_POSTHOG_KEY;
    if (!key) return;

    const { default: posthog } = await import("posthog-js");
    const apiHost = import.meta.env.VITE_POSTHOG_HOST?.trim() || DEFAULT_POSTHOG_HOST;

    posthog.init(key, {
      api_host: apiHost,
      capture_pageview: "history_change",
      capture_pageleave: true,
      capture_performance: { web_vitals: true },
      autocapture: false,
      disable_session_recording: true,
      person_profiles: "identified_only",
    });

    initialized = true;
  })();

  await initPromise;
}

/** Fire-and-forget bootstrap for client mount (no-op during SSR / dev / tests). */
export function initAnalytics(): void {
  void initAnalyticsAsync();
}

export function captureEvent(event: string, properties?: AnalyticsProperties): void {
  if (!isAnalyticsEnabled()) return;

  void (async () => {
    await initAnalyticsAsync();
    if (!initialized) return;
    const { default: posthog } = await import("posthog-js");
    posthog.capture(event, properties);
  })();
}
