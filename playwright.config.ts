// free signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'list',
  timeout: 60_000,
  use: {
    baseURL: 'http://localhost:3100',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
  webServer: {
    command: 'bun run --bun next build && bun run --bun next start --port 3100',
    url: 'http://localhost:3100',
    reuseExistingServer: false,
    env: { NEXT_INSTANT_TEST: '1' },
    timeout: 300_000,
  },
})
