import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('sitemap.xml', site).toString();
  // Conecta Coclé se publica aparte en /conecta-cocle/ con su propio sitemap.
  const conecta = new URL('conecta-cocle/sitemap-index.xml', site).toString();
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\nSitemap: ${conecta}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
