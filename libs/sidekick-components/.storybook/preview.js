import { defineCustomElements } from "../../../dist/libs/sidekick-components/loader";

defineCustomElements();

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" }
};
