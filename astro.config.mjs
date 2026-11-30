import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia por tu dominio real antes de publicar (necesario para sitemap y SEO)
export default defineConfig({
  site: 'https://www.tudominio.es',
  integrations: [sitemap()],
});
