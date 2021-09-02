import assert from "assert";

declare const __BUILD_VERSION__: string;

/*
 * IMPORTANT
 * This file is replaced by `environment.prod.ts` when the app is built for production.
 * (see `fileReplacements` in `workspace.json`)
 * This file should include references to environment variables loaded by dotenv for development.
 * Make sure to change `environment.prod.ts` as needed when updating this file.
 */

export const environment = {
  production: false,
  version: __BUILD_VERSION__,

  // These properties should reference `process.env` for development builds.
  googleClientId: process.env.GOOGLE_CLIENT_ID,
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
  sumoLogUrl: process.env.SUMO_LOG_ENDPOINT
};

const missingEnvVarErrorMessage = `An environment variable is missing! \
Create a ".env" file in the root of the repo with the contents from \
the "Sidekick development env variables" note in 1Password.`;

assert(environment.googleClientId, missingEnvVarErrorMessage);
assert(environment.googleClientSecret, missingEnvVarErrorMessage);
// sumoLogUrl is not required for development
