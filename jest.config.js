module.exports = {
  testEnvironment: 'jsdom',
  'setupFiles': [
    './test/setup.js',
  ],
  coveragePathIgnorePatterns: ['/node_modules/', '<rootDir>/test/'],
}
