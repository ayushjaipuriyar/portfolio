import { createWorkersCacheConfig } from '@vinext/cloudflare/cache/config';
import { bindings, defineConfig, defineWorker } from 'cf/config';

const cache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...cache,
    name: 'web',
    entrypoint: 'vinext/server/fetch-handler',
    compatibilityDate: '2026-10-06',
    compatibilityFlags: ['nodejs_compat'],
    assets: { notFoundHandling: 'none' },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
    },
  }),
});
