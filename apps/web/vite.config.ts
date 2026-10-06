import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cloudflare } from '@cloudflare/vite-plugin';
import { workersCacheCdnAdapter } from '@vinext/cloudflare/cache/workers-cache-cdn-adapter';
import { imagesOptimizer } from '@vinext/cloudflare/images/images-optimizer';
import vinext from 'vinext';
import { defineConfig, loadEnv } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  // Next.js auto-injects NEXT_PUBLIC_* from the repo-root .env.local. Vite does
  // not, and it resolves env relative to this package, so read the root dir
  // explicitly or client code silently sees undefined at runtime.
  const env = loadEnv(mode, resolve(__dirname, '../..'), '');

  const publicEnv = Object.fromEntries(
    Object.entries(env)
      .filter(([key]) => key.startsWith('NEXT_PUBLIC_'))
      .map(([key, value]) => [`process.env.${key}`, JSON.stringify(value)])
  );

  return {
    plugins: [
      vinext({
        cache: { cdn: workersCacheCdnAdapter() },
        images: { optimizer: imagesOptimizer() },
      }),
      cloudflare({
        viteEnvironment: {
          name: 'rsc',
          childEnvironments: ['ssr'],
        },
      }),
    ],
    define: publicEnv,
  };
});
