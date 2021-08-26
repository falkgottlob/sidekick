module.exports = {
  displayName: "sidekick-components-vue",
  preset: "../../jest.preset.js",
  transform: {
    "^.+\\.vue$": "vue-jest",
    ".+\\.(css|styl|less|sass|scss|svg|png|jpg|ttf|woff|woff2)$":
      "jest-transform-stub",
    "^.+\\.tsx?$": "ts-jest"
  },
  moduleFileExtensions: ["ts", "tsx", "vue", "js", "json"],
  coverageDirectory: "../../coverage/libs/sidekick-components-vue",
  snapshotSerializers: ["jest-serializer-vue"],
  globals: {
    "ts-jest": {
      tsconfig: "<rootDir>/tsconfig.spec.json"
    },
    "vue-jest": {
      tsConfig: `${__dirname}/tsconfig.spec.json`
    }
  }
};
