import { defineConfig, devices } from '@playwright/test';

// Not the port of `pnpm preview`, so an open preview never answers for the build under test.
const port = 4178;
const url = `http://127.0.0.1:${port}`;

// Runs against the production build, since prerendering is part of what we test.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: `node scripts/serve.ts ${port}`, url },
});
