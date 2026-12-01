// robots.txt con la dirección real del sitemap
import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(`${base}sitemap-index.xml`, site)}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
