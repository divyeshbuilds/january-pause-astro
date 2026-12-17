import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://divyeshbuilds.github.io',
  base: '/january-pause-astro',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
