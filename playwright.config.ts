// Browser tests run against the real build, served the way GitHub Pages serves it. They use the Chrome already
// installed, so nothing is downloaded. Set ALL_BROWSERS=1 to add Firefox and Safari's engine.
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4387/Portfolio/', trace: 'retain-on-failure' },
  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    ...(process.env.ALL_BROWSERS
      ? [{ name: 'firefox', use: devices['Desktop Firefox'] }, { name: 'safari', use: devices['Desktop Safari'] }]
      : []),
  ],
  webServer: { command: 'npx astro preview --port 4387 --ignore-lock', url: 'http://localhost:4387/Portfolio/', reuseExistingServer: !process.env.CI },
});
