import { defineConfig, devices } from "@playwright/test"

// Visual regression over the static Storybook build. `pnpm build-storybook`
// first, then `pnpm test:visual` (or `pnpm test:visual --update-snapshots`).
export default defineConfig({
  testDir: "visual",
  fullyParallel: true,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: "http://localhost:6007", ...devices["Desktop Chrome"] },
  webServer: {
    command: "node visual/serve.mjs",
    url: "http://localhost:6007/index.json",
    reuseExistingServer: !process.env.CI,
  },
})
