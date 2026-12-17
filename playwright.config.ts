import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'line',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    name: 'nextjs',
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: false, // Forzar reinicio para que tome las env vars
    timeout: 120000,
    stdout: 'pipe',
    stderr: 'pipe',
    env: {
      E2E_TEST_MOCK: '1',
      NEXT_PUBLIC_SUPABASE_URL: 'http://localhost:4000',
      NEXT_PUBLIC_SUPABASE_ANON_KEY: 'mock-anon-key-for-testing',
    },
  },
  globalSetup: require.resolve('./tests/e2e/mocks/global-setup-node.cjs'),
  globalTeardown: require.resolve('./tests/e2e/mocks/global-teardown-node.cjs'),
});