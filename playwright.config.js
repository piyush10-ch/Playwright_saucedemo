import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,  // ye already hai
 
  use: {
    headless: false,
    trace: 'on-first-retry',
  },
})