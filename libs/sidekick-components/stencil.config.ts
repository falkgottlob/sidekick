import { Config } from "@stencil/core";
import { sass } from "@stencil/sass";
import { reactOutputTarget } from "@stencil/react-output-target";
import {
  angularOutputTarget,
  ValueAccessorConfig
} from "@stencil/angular-output-target";
import {
  vueOutputTarget,
  ComponentModelConfig
} from "@stencil/vue-output-target";

const angularValueAccessorBindings: ValueAccessorConfig[] = [];
const vueComponentModels: ComponentModelConfig[] = [];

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
