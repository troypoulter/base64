import { useEffect } from "react";

import { initAnalytics } from "@/lib/analytics";

/** Client-only PostHog bootstrap (no-op in dev, SSR, tests, or without API key). */
export function PostHogProvider() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return null;
}
