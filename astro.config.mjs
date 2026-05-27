import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://estuaryescapes.com.au',
  integrations: [sitemap()],
});
