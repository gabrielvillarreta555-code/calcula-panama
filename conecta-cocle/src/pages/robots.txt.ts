import type { APIRoute } from 'astro';
import { ES_PRUEBA } from '../lib/datos.ts';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL;
  const mapa = new URL(`${base.replace(/\/$/, '')}/sitemap-index.xml`, site).href;
  const cuerpo = ES_PRUEBA
    ? '# Versión de prueba con negocios ficticios: no indexar.\nUser-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${mapa}\n`;
  return new Response(cuerpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
