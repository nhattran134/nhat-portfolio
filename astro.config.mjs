// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://nathantr.com',
  output: 'static',
  integrations: [sitemap()],
  // Vite 8 writes `width<=639px` media queries by default, which Safari ignores before 16.4
  vite: { build: { cssTarget: 'safari16' } },
});
