import {
  angularOutputTarget,
  ValueAccessorConfig
} from "@stencil/angular-output-target";
import { Config } from "@stencil/core";
import { reactOutputTarget } from "@stencil/react-output-target";
import { sass } from "@stencil/sass";

const angularValueAccessorBindings: ValueAccessorConfig[] = [];

export const config: Config = {
  namespace: "sidekick-components",
  taskQueue: "async",
  plugins: [sass()],
  globalStyle: "./src/styles.scss",
  outputTargets: [
    {
      type: "dist",
      esmLoaderPath: "../loader",
      dir: "../../dist/libs/sidekick-components/dist",
      copy: [
        { src: "scss/fonts", dest: "fonts", warn: true },
        { src: "scss/*.scss" },
        { src: "styles.scss", dest: "sidekick-components.scss" }
      ]
    },
    {
      type: "docs-readme"
    },
    {
      type: "www",
      dir: "../../dist/libs/sidekick-components/www",
      serviceWorker: null, // disable service workers
      copy: [{ src: "scss/fonts", dest: "build/fonts" }]
    },
    reactOutputTarget({
      componentCorePackage: "@commure/sidekick-components",
      proxiesFile:
        "../../../libs/sidekick-components-react/src/generated/components.ts",
      includeDefineCustomElements: false
    }),
    angularOutputTarget({
      componentCorePackage: "@commure/sidekick-components",
      directivesProxyFile:
        "../../../libs/sidekick-components-angular/src/generated/directives/proxies.ts",
      valueAccessorConfigs: angularValueAccessorBindings
    })
  ]
};
