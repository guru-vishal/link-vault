export default {
  testEnvironment: "node",

  testMatch: [
    "**/tests/**/*.test.js",
  ],

  setupFiles: [
    "<rootDir>/tests/setupEnv.js",
  ],

  setupFilesAfterEnv: [
    "<rootDir>/tests/setupDatabase.js",
  ],

  transform: {},

  clearMocks: true,

  restoreMocks: true,

  verbose: true,

  testTimeout: 60000,
};