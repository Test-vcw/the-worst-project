/**
 * Custom test fixtures for Playwright
 * Extends the default test fixture with custom setup
 */
const { test: baseTest } = require('@playwright/test');
const HomePage = require('../pages/HomePage');

/**
 * Extended test fixture with custom pages and utilities
 */
const test = baseTest.extend({
  // Create a home page instance for each test
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  // Example: Authenticated context
  // authenticatedPage: async ({ browser }, use) => {
  //   const context = await browser.newContext({
  //     storageState: 'storageState.json'
  //   });
  //   const page = await context.newPage();
  //   await use(page);
  //   await context.close();
  // },

  // Example: Mobile context
  mobileContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      viewport: { width: 375, height: 667 },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1'
    });
    await use(context);
    await context.close();
  },

  // Example: Desktop context with specific settings
  desktopContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      geolocation: { longitude: 48.8584, latitude: 2.2945 },
      permissions: ['geolocation']
    });
    await use(context);
    await context.close();
  },

  // Example: Context with color scheme preference
  darkModeContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      colorScheme: 'dark'
    });
    await use(context);
    await context.close();
  },

  // Example: Context with timezone
  timezoneContext: async ({ browser }, use) => {
    const context = await browser.newContext({
      timezoneId: 'America/New_York'
    });
    await use(context);
    await context.close();
  }
});

module.exports = test;
