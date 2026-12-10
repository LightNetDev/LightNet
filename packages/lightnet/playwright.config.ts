import { defineConfig, devices } from "@playwright/test"

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./__e2e__",
  globalSetup: "./__e2e__/global.setup.ts",
  globalTeardown: "./__e2e__/global.teardown.ts",
  fullyParallel: true,
  // CI runners do nothing else, so use every core. Locally, keep Playwright's
  // default of half the cores so the machine stays usable.
  workers: process.env.CI ? "100%" : undefined,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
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
