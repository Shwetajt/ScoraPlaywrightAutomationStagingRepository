const BasePage = require('./BasePage');

/**
 * LoginPage - Page Object for Login functionality
 */
class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Locators - Update these based on your application
    this.locators = {
      usernameInput: '//*[@id="email"]', // or 'input[name="username"]'
      passwordInput: '//*[@id="pswd"]', // or 'input[name="password"]'
      selectAccount: '//div[@class="selected"]',
      selectAccountSKU: '//div[normalize-space(text())="SKU"]',
      loginButton: '//button[contains(normalize-space(.), "Sign In")]', // or '#login-button'
      errorMessage: '.error-message', // or '.alert-danger'
      successMessage: '.success-message',
      logoutButton: '#logout',
      forgotPasswordLink: 'a[href*="forgot-password"]',
      rememberMeCheckbox: 'input[type="checkbox"]',
      pageHeading: 'h1',
      
      // Dashboard elements (to verify successful login)
      dashboardContainer: '.dashboard',
      userProfileIcon: '.user-profile',
      welcomeMessage: '.welcome-message'
    };
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.navigate('/login'); // Update with your login URL path
    await this.waitForPageLoad();
  }

  /**
   * Enter username
   * @param {string} username - Username to enter
   */
  async enterUsername(username) {
    await this.waitForElement(this.locators.usernameInput);
    await this.fill(this.locators.usernameInput, username);
  }

  /**
   * Enter password
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    await this.waitForElement(this.locators.passwordInput);
    await this.fill(this.locators.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.click(this.locators.loginButton);
  }

  /**
   * Complete login process
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
    await this.waitForPageLoad();
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message
   */
  async getErrorMessage() {
    await this.waitForElement(this.locators.errorMessage);
    return await this.getText(this.locators.errorMessage);
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>} Visibility status
   */
  async isErrorMessageDisplayed() {
    return await this.isVisible(this.locators.errorMessage);
  }

  /**
   * Check if user is logged in (by checking dashboard element)
   * @returns {Promise<boolean>} Login status
   */
  async isLoggedIn() {
    try {
      // Wait for dashboard or profile element to appear
      await this.waitForElement(this.locators.dashboardContainer, 5000);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get welcome message
   * @returns {Promise<string>} Welcome message text
   */
  async getWelcomeMessage() {
    await this.waitForElement(this.locators.welcomeMessage);
    return await this.getText(this.locators.welcomeMessage);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    await this.click(this.locators.forgotPasswordLink);
  }

  /**
   * Toggle remember me checkbox
   */
  async toggleRememberMe() {
    await this.click(this.locators.rememberMeCheckbox);
  }

  /**
   * Logout user
   */
  async logout() {
    await this.click(this.locators.logoutButton);
    await this.waitForPageLoad();
  }

  /**
   * Verify login page is displayed
   * @returns {Promise<boolean>} Page visibility status
   */
  async isLoginPageDisplayed() {
    return await this.isVisible(this.locators.usernameInput) &&
           await this.isVisible(this.locators.passwordInput) &&
           await this.isVisible(this.locators.loginButton);
  }

  /**
   * Get page heading text
   * @returns {Promise<string>} Heading text
   */
  async getPageHeading() {
    return await this.getText(this.locators.pageHeading);
  }

  /**
   * Clear login form
   */
  async clearLoginForm() {
    await this.clearField(this.locators.usernameInput);
    await this.clearField(this.locators.passwordInput);
  }
}

module.exports = LoginPage;