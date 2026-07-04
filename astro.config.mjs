import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://astro-haze.weihaobu.cn',
  integrations: [sitemap()],
  output: 'static',
  build: {
    format: 'directory',
  },
});
