const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const { loginTestData, expectedMessages } = require('../utils/testData');

/**
 * Login Test Suite
 */
test.describe('Login Functionality Tests', () => {
  
  let loginPage;

  /**
   * Before each test - Navigate to login page
   */
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
  });

  /**
   * Test 1: Verify login page is displayed
   */
  test('TC001 - Verify login page loads successfully', async () => {
    // Verify login page elements are visible
    const isDisplayed = await loginPage.isLoginPageDisplayed();
    expect(isDisplayed).toBeTruthy();

    // Verify page title or heading
    const pageTitle = await loginPage.getTitle();
    expect(pageTitle).toContain('How do I Sign In?'); // Update based on your app

    console.log('✅ Login page loaded successfully');
  });

  /**
   * Test 2: Successful login with valid credentials
   */
  test('TC002 - Login with valid credentials', async () => {
    // Perform login
    await loginPage.login(
      loginTestData.validUser.username,
      loginTestData.validUser.password
    );

    // Verify successful login
    const isLoggedIn = await loginPage.isLoggedIn();
    expect(isLoggedIn).toBeTruthy();

    // Verify URL changed to dashboard
    const currentUrl = await loginPage.getCurrentUrl();
    expect(currentUrl).toContain('dashboard'); // Update based on your app

    console.log('✅ Login successful with valid credentials');
  });

  /**
   * Test 3: Login with invalid credentials
   */
  test('TC003 - Login with invalid credentials', async () => {
    // Attempt login with invalid credentials
    await loginPage.login(
      loginTestData.invalidUser.username,
      loginTestData.invalidUser.password
    );

    // Verify error message is displayed
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    // Verify error message text
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid'); // Update based on your app

    console.log('✅ Error message displayed for invalid credentials');
  });

  /**
   * Test 4: Login with empty username
   */
  test('TC004 - Login with empty username', async () => {
    await loginPage.enterPassword(loginTestData.validUser.password);
    await loginPage.clickLoginButton();

    // Verify error message
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    console.log('✅ Validation error shown for empty username');
  });

  /**
   * Test 5: Login with empty password
   */
  test('TC005 - Login with empty password', async () => {
    await loginPage.enterUsername(loginTestData.validUser.username);
    await loginPage.clickLoginButton();

    // Verify error message
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    console.log('✅ Validation error shown for empty password');
  });

  /**
   * Test 6: Login with empty credentials
   */
  test('TC006 - Login with both fields empty', async () => {
    await loginPage.clickLoginButton();

    // Verify error message is displayed
    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    console.log('✅ Validation error shown for empty credentials');
  });

  /**
   * Test 7: Verify password field masking
   */
  test('TC007 - Verify password field is masked', async ({ page }) => {
    await loginPage.enterPassword('testPassword123');
    
    // Verify password field type is 'password'
    const passwordField = page.locator(loginPage.locators.passwordInput);
    const fieldType = await passwordField.getAttribute('type');
    expect(fieldType).toBe('password');

    console.log('✅ Password field is properly masked');
  });

  /**
   * Test 8: Verify login button is clickable
   */
  test('TC008 - Verify login button is enabled', async ({ page }) => {
    const loginButton = page.locator(loginPage.locators.loginButton);
    const isEnabled = await loginButton.isEnabled();
    expect(isEnabled).toBeTruthy();

    console.log('✅ Login button is enabled and clickable');
  });

  /**
   * After each test - Take screenshot on failure (automatic with config)
   */
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      console.log(`❌ Test failed: ${testInfo.title}`);
    }
  });
});