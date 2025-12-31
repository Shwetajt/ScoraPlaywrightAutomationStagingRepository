require('dotenv').config();

/**
 * Test Data for Login Tests
 */
const loginTestData = {
  validUser: {
    username: process.env.USERNAME || 'valid_user@example.com',
    password: process.env.PASSWORD || 'ValidPass123!',
  },

  invalidUser: {
    username: 'invalid_user@example.com',
    password: 'WrongPassword123',
  },

  emptyCredentials: {
    username: '',
    password: '',
  },

  invalidUsername: {
    username: 'nonexistent@example.com',
    password: 'SomePassword123',
  },

  invalidPassword: {
    username: process.env.USERNAME || 'valid_user@example.com',
    password: 'WrongPassword',
  },

  sqlInjection: {
    username: "admin' OR '1'='1",
    password: "password' OR '1'='1",
  },

  specialCharacters: {
    username: 'user@test.com',
    password: 'P@ssw0rd!#$%',
  },
};

/**
 * Expected Messages
 */
const expectedMessages = {
  loginSuccess: 'Welcome',
  invalidCredentials: 'Invalid username or password',
  emptyUsername: 'Username is required',
  emptyPassword: 'Password is required',
  accountLocked: 'Account has been locked',
};

/**
 * URLs
 */
const urls = {
  login: '/login',
  dashboard: '/dashboard',
  forgotPassword: '/forgot-password',
};

module.exports = {
  loginTestData,
  expectedMessages,
  urls,
};