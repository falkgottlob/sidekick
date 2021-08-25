import { Config } from '@stencil/core';

import { sass } from '@stencil/sass';

export const config: Config = {
  namespace: 'sidekick-components',
  taskQueue: 'async',
  plugins: [sass()],
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
      dir: '../../dist/libs/sidekick-components/dist',
    },
    {
      type: 'www',
      dir: '../../dist/libs/sidekick-components/www',
      serviceWorker: null, // disable service workers
    },
  ],
};
