import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://elizabethtonfencebuilders.com',
  integrations: [sitemap()],
});
