// playwright.config.ts
import { PlaywrightTestConfig } from "@playwright/test";
import { addAliases } from "module-alias";

addAliases({
  "@commure/sidekick-utils": __dirname + "/libs/sidekick-utils/src/index.ts"
});

const config: PlaywrightTestConfig = {
  // Look for test files in the "tests" directory, relative to this configuration file
  testDir: "e2e",

  // Each test is given 30 seconds
  timeout: 30000,

  // Forbid test.only on CI
  forbidOnly: !!process.env.CI,

  // Two retries for each test
  retries: 2,

  // Limit the number of workers on CI, use default locally
  workers: process.env.CI ? 2 : undefined,

  use: {
    // Configure browser and context here
  }
};
// eslint-disable-next-line import/no-default-export
export default config;
