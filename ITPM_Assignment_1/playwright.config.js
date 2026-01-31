const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000, // Increase global timeout to 60 seconds
  use: {
    headless: false, // Set to false to see if the page is actually loading
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
  },
});