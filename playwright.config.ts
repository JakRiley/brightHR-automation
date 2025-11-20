import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
    timeout: 60000,
  use: {
    headless: false, // Show the browser while testing
      viewport: { width: 1280, height: 720 },
        ignoreHTTPSErrors: true,
          video: 'on-first-retry',
  },
});