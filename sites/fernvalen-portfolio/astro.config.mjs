import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://fernvalen-portfolio.web.app',
  base: '/',
  vite: {
    resolve: {
      alias: {
        '@site-config': fileURLToPath(new URL('./src/siteConfig.ts', import.meta.url)),
      },
    },
  },
});
