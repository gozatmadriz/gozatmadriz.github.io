import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL / BASE_PATH permiten generar la vista previa de GitHub Pages
// (el workflow las calcula solo). Sin variables = dominio final en la raíz.
export default defineConfig({
  site: process.env.SITE_URL || 'https://gozatmadriz.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap()],
});
