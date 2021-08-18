import type { Config } from "@jest/types";

// Sync object
const config: Config.InitialOptions = {
  verbose: true,
  preset: "ts-jest",
  coverageThreshold: {
    global: {
      lines: 50,
      statements: 50,
      functions: 50
    }
  },
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^@uikit/(.*)": "<rootDir>/src/renderer/uikit/$1",
    "@/(.*)": "<rootDir>/src/$1"
  },
  setupFilesAfterEnv: ["./jest.setup.ts"]
};
export default config;
