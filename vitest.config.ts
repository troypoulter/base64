import { playwright } from "@vitest/browser-playwright";
import { mergeConfig } from "vitest/config";

import viteConfig from "./vite.config.ts";

export default mergeConfig(viteConfig, {
  test: {
    globals: true,
    exclude: ["**/node_modules/**", "**/e2e/**"],
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: "chromium" }],
      headless: true,
    },
  },
});
