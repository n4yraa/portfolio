import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aaryanpaneru.com.np',
  integrations: [sitemap()],
});
