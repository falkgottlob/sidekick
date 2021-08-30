import { Config } from "@stencil/core";

import { sass } from "@stencil/sass";

import { reactOutputTarget } from "@stencil/react-output-target";

const angularValueAccessorBindings: ValueAccessorConfig[] = [];

import {
  angularOutputTarget,
  ValueAccessorConfig
} from "@stencil/angular-output-target";

const vueComponentModels: ComponentModelConfig[] = [];

import {
  vueOutputTarget,
  ComponentModelConfig
} from "@stencil/vue-output-target";

export const config: Config = {
  namespace: "sidekick-components",
  taskQueue: "async",
  plugins: [
    sass({
      injectGlobalPaths: [
        // uncomment when this issue is resolved
        // https://github.com/ionic-team/stencil-sass/issues/49
        // "src/globals/_fonts.scss",
        // "src/globals/_variables.scss",
        // "src/globals/_functions.scss",
        // "src/globals/_mixins.scss",
        // "src/globals/_placeholders.scss",
        // "src/globals/_typography.scss"
      ]
    })
  ],
  outputTargets: [
    {
      type: "dist",
      esmLoaderPath: "../loader",
      dir: "../../dist/libs/sidekick-components/dist",
      copy: [{ src: "globals/fonts", dest: "./fonts", warn: true }]
    },
    {
      type: "www",
      dir: "../../dist/libs/sidekick-components/www",
      serviceWorker: null, // disable service workers
      copy: [{ src: "globals/fonts", dest: "build/fonts" }]
    },
    reactOutputTarget({
      componentCorePackage: "@sidekick/sidekick-components",
      proxiesFile:
        "../../../libs/sidekick-components-react/src/generated/components.ts",
      includeDefineCustomElements: true
    }),
    angularOutputTarget({
      componentCorePackage: "@sidekick/sidekick-components",
      directivesProxyFile:
        "../../../libs/sidekick-components-angular/src/generated/directives/proxies.ts",
      valueAccessorConfigs: angularValueAccessorBindings
    }),
    vueOutputTarget({
      componentCorePackage: "@sidekick/sidekick-components",
      proxiesFile:
        "../../../libs/sidekick-components-vue/src/generated/components.ts",
      componentModels: vueComponentModels
    })
  ]
};
