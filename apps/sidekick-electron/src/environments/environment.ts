import assert from "assert";

/*
 * IMPORTANT
 * This file is replaced by `environment.prod.ts` when the app is built for production.
 * (see `fileReplacements` in `workspace.json`)
 * This file should include references to environment variables loaded by dotenv for development.
 * Make sure to change `environment.prod.ts` as needed when updating this file.
 */

export const environment = {
  production: false,

  // These properties should reference `process.env` for development builds.
  version: "DEV-VERSION",
  googleClientId: process.env.GOOGLE_CLIENT_ID ?? "",
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
  sumoLogUrl: process.env.SUMO_LOG_ENDPOINT ?? "",
  cloudsmithEntitlementToken: process.env.CLOUDSMITH_ENTITLEMENT_TOKEN ?? ""
};

const missingEnvVarErrorMessage = `An environment variable is missing! \
Create a ".env" file in the root of the repo with the contents from \
the "Sidekick development env variables" note in 1Password.`;

assert(environment.googleClientId, missingEnvVarErrorMessage);
assert(environment.googleClientSecret, missingEnvVarErrorMessage);
// sumoLogUrl is not required for development
