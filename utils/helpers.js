/**
 * Helper utilities for tests
 */

/**
 * Generate random email
 * @returns {string} Random email
 */
function generateRandomEmail() {
  const timestamp = Date.now();
  return `testuser${timestamp}@example.com`;
}

/**
 * Generate random string
 * @param {number} length - Length of string
 * @returns {string} Random string
 */
function generateRandomString(length = 10) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

/**
 * Wait for specific duration
 * @param {number} milliseconds - Duration in ms
 * @returns {Promise}
 */
function sleep(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

/**
 * Format date
 * @param {Date} date - Date object
 * @returns {string} Formatted date
 */
function formatDate(date = new Date()) {
  return date.toISOString().split('T')[0];
}

/**
 * Get current timestamp
 * @returns {string} Timestamp
 */
function getTimestamp() {
  return new Date().toISOString().replace(/:/g, '-').split('.')[0];
}

/**
 * Log test step
 * @param {string} message - Log message
 */
function logStep(message) {
  console.log(`\n📍 ${message}`);
}

/**
 * Log success
 * @param {string} message - Success message
 */
function logSuccess(message) {
  console.log(`✅ ${message}`);
}

/**
 * Log error
 * @param {string} message - Error message
 */
function logError(message) {
  console.log(`❌ ${message}`);
}

module.exports = {
  generateRandomEmail,
  generateRandomString,
  sleep,
  formatDate,
  getTimestamp,
  logStep,
  logSuccess,
  logError,
};