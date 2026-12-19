import { defineConfig } from '@playwright/test';
export default defineConfig({
  globalSetup: require.resolve('./src/framework/lifeCycle/global-setup'),
  globalTeardown: require.resolve('./src/framework/lifeCycle/global-teardown'),
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 2,
  workers: process.env.CI ? 1 : undefined,
  outputDir: 'artifacts/test-results',
  reporter: [
    ['line'],
    ['html', { outputFolder: 'artifacts/playwright-report' }],
    ['allure-playwright', { resultsDir: 'artifacts/allure-results' }]
  ],
  use: {
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'api',
    },
  ],
});
