module.exports = {
  displayName: 'sidekick',
  preset: '../../jest.preset.js',
  verbose: true,
  transform: {
    '^(?!.*\\.(js|jsx|ts|tsx|css|json)$)': '@nrwl/react/plugins/jest',
    '^.+\\.[tj]sx?$': 'babel-jest',
  },
  globals: {
    'ts-jest': {
      tsConfig: '<rootDir>/tsconfig.spec.json',
    },
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  coverageDirectory: '../../coverage/apps/sidekick',
  coverageThreshold: {
    global: {
      lines: 50,
      statements: 50,
      functions: 50
    }
  },
  moduleNameMapper: {
    "^@uikit/(.*)": "<rootDir>/src/renderer/uikit/$1",
    "@app/(.*)": "<rootDir>/src/$1"
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"]
};
