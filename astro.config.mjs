import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://fernvalen.github.io',
  base: '/my-portfolio',
  redirects: {
    '/': '/my-portfolio/home',
  },
});
