module.exports = {
  clearMocks: true,
  snapshotFormat: { escapeString: true, printBasicPrototype: true },
  coverageDirectory: 'coverage',
  testPathIgnorePatterns: ['node_modules', '<rootDir>/dist'],
  setupFilesAfterEnv: ['./setup-jest.js'],
};
