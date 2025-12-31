const { testasbase, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

/**
 * Custom fixtures for test setup
 * This allows automatic initialization of page objects
 */
const test = base.extend({
  /**
   * LoginPage fixture - automatically creates LoginPage instance
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * Authenticated page fixture - logs in before tests
   * Use this when tests require user to be already logged in
   */
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.login(
      process.env.USERNAME || 'valid_user@example.com',
      process.env.PASSWORD || 'ValidPass123!'
    );
    await use(page);
  },
});

module.exports = { test, expect };