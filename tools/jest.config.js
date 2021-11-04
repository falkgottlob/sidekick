module.exports = {
  displayName: "tools",
  preset: "../jest.preset.js",
  roots: ["<rootDir>/generators"],
  testMatch: ["**/__tests__/**/*.+(ts|js)", "**/?(*.)+(spec|test).+(ts|js)"],
  transform: {
    "^.+\\.[tj]s$": "ts-jest"
  },
  globals: {
    "ts-jest": {
      tsconfig: "<rootDir>/tsconfig.spec.json"
    }
  },
  moduleFileExtensions: ["ts", "js", "html"],
  coverageDirectory: "../coverage"
};
