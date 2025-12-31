/**
 * BasePage - Contains common methods for all page objects
 */
class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL
   * @param {string} url - URL to navigate to
   */
  async navigate(url) {
    await this.page.goto(url);
  }

  /**
   * Click on an element
   * @param {string} locator - Element locator
   */
  async click(locator) {
    await this.page.locator(locator).click();
  }

  /**
   * Fill input field
   * @param {string} locator - Element locator
   * @param {string} text - Text to fill
   */
  async fill(locator, text) {
    await this.page.locator(locator).fill(text);
  }

  /**
   * Get text content of an element
   * @param {string} locator - Element locator
   * @returns {Promise<string>} Text content
   */
  async getText(locator) {
    return await this.page.locator(locator).textContent();
  }

  /**
   * Wait for element to be visible
   * @param {string} locator - Element locator
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElement(locator, timeout = 10000) {
    await this.page.locator(locator).waitFor({ 
      state: 'visible', 
      timeout 
    });
  }

  /**
   * Check if element is visible
   * @param {string} locator - Element locator
   * @returns {Promise<boolean>} Visibility status
   */
  async isVisible(locator) {
    return await this.page.locator(locator).isVisible();
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Take screenshot
   * @param {string} screenshotName - Name of the screenshot
   */
  async takeScreenshot(screenshotName) {
    await this.page.screenshot({ 
      path: `test-results/screenshots/${screenshotName}.png`,
      fullPage: true 
    });
  }

  /**
   * Get current page URL
   * @returns {string} Current URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getTitle() {
    return await this.page.title();
  }

  /**
   * Press keyboard key
   * @param {string} key - Key to press
   */
  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  /**
   * Wait for specific duration
   * @param {number} milliseconds - Duration in milliseconds
   */
  async wait(milliseconds) {
    await this.page.waitForTimeout(milliseconds);
  }

  /**
   * Reload page
   */
  async reload() {
    await this.page.reload();
  }

  /**
   * Go back in browser history
   */
  async goBack() {
    await this.page.goBack();
  }

  /**
   * Clear input field
   * @param {string} locator - Element locator
   */
  async clearField(locator) {
    await this.page.locator(locator).clear();
  }

  /**
   * Select option from dropdown
   * @param {string} locator - Element locator
   * @param {string} value - Value to select
   */
  async selectDropdown(locator, value) {
    await this.page.locator(locator).selectOption(value);
  }

  /**
   * Check if element is enabled
   * @param {string} locator - Element locator
   * @returns {Promise<boolean>} Enabled status
   */
  async isEnabled(locator) {
    return await this.page.locator(locator).isEnabled();
  }
}

module.exports = BasePage;