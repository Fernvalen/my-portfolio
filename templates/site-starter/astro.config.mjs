import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://__FIREBASE_PROJECT__.web.app',
  base: '/',
  vite: {
    resolve: {
      alias: {
        '@site-config': fileURLToPath(new URL('./src/siteConfig.ts', import.meta.url)),
      },
    },
  },
});
