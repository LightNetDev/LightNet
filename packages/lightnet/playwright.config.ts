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
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
    contextOptions: {
      reducedMotion: "reduce",
    },
    viewport: { width: 1280, height: 800 }, // Set default viewport
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
})
