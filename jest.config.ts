module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  coverageThreshold: {
    global: {
      lines: 50,
      statements: 50,
      functions: 50
    }
  }
};
