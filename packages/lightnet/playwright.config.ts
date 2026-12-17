import { defineConfig, devices } from "@playwright/test"

export default defineConfig({
  testDir: "./__e2e__",
  globalSetup: "./__e2e__/global.setup.ts",
  globalTeardown: "./__e2e__/global.teardown.ts",
  fullyParallel: true,
  // `undefined` keeps Playwright's default of half the CPU cores.
  workers: process.env.CI ? "100%" : undefined,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: "html",
  use: {
    trace: "on-first-retry",
    contextOptions: {
      reducedMotion: "reduce",
    },
    viewport: { width: 1280, height: 800 },
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
})
