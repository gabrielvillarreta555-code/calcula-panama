// Uso: node scripts/verificar-seo.mjs <carpeta dist> <produccion|prueba>
// Revisa cada página compilada: título, descripción, canonical absoluta y coherente, robots, idioma,
// un solo h1, JSON-LD válido, sitemap y robots.txt.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const modo = process.argv[3] ?? 'produccion';
// «publicado»: la compilación que va a calculapanama.com, que ya tiene el correo de contacto.
const publicado = process.argv[4] === 'publicado';
const site = (process.env.SITE_URL || 'https://gabrielvillarreta555-code.github.io/').replace(/\/$/, '');
const base = process.env.BASE_PATH || '/conecta-cocle/';
const errores = [];
const paginas = [];

function recorrer(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (f.endsWith('.html')) paginas.push(p);
  }
}
recorrer(dist);

const unico = (html, re) => [...html.matchAll(re)].map(m => m[1]);
const titulos = new Map();
const indexables = [];

for (const p of paginas) {
  const rel = relative(dist, p).replaceAll('\\', '/');
  const html = readFileSync(p, 'utf8');
  const err = m => errores.push(`${rel}: ${m}`);
  const titulo = unico(html, /<title>([^<]*)<\/title>/g);
  if (titulo.length !== 1 || titulo[0].length < 10 || titulo[0].length > 70) err(`título ausente o de largo raro (${titulo[0]?.length ?? 0})`);
  else { if (titulos.has(titulo[0]) && rel !== '404.html') err(`título repetido con ${titulos.get(titulo[0])}`); titulos.set(titulo[0], rel); }
  const desc = unico(html, /<meta name="description" content="([^"]*)"/g);
  if (desc.length !== 1 || desc[0].length < 50 || desc[0].length > 170) err(`descripción ausente o de largo raro (${desc[0]?.length ?? 0})`);
  if (!/<html lang="es-PA">/.test(html)) err('falta lang="es-PA"');
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`tiene ${h1} h1`);
  const robots = unico(html, /<meta name="robots" content="([^"]*)"/g)[0];
  const canon = unico(html, /<link rel="canonical" href="([^"]*)"/g);
  const esperado = rel === 'index.html' ? `${site}${base}` : `${site}${base}${rel.replace(/index\.html$/, '')}`;
  // Una página indexable necesita su canonical; una sin indexar puede no tenerla, pero si la tiene debe ser correcta.
  if (robots === 'index, follow' && canon.length !== 1) err('canonical ausente o repetida');
  if (canon.length > 1) err('canonical repetida');
  else if (canon.length === 1 && canon[0] !== esperado) err(`canonical ${canon[0]} ≠ ${esperado}`);
  if (modo === 'prueba' && robots !== 'noindex, nofollow') err('en prueba toda página debe ser noindex');
  // En producción solo pueden ir sin indexar la 404, las herramientas internas y las páginas por necesidad
  // que todavía no tienen información suficiente (BLS-CC-003, sección 11).
  const puedeNoIndexar = rel === '404.html' || rel.startsWith('herramientas/') || rel.startsWith('penonome/') || rel.startsWith('negocios/') || rel.startsWith('lugares/');
  if (modo === 'produccion' && robots !== 'index, follow' && !(puedeNoIndexar && robots === 'noindex, nofollow')) err(`robots inesperado: ${robots}`);
  if (modo === 'produccion' && rel.startsWith('herramientas/') && robots !== 'noindex, nofollow') err('las herramientas internas no se indexan');
  // Desde el 23 dic 2026 (decisión de Gabriel) las fichas públicas se indexan, siempre con su sello «sin verificar».
  if (rel.startsWith('lugares/')) {
    // Cada ficha debe dejar pedir corrección y retiro (orden del 24 dic 2026).
    if (!/data-pedir-correccion/.test(html) || !/data-pedir-retiro/.test(html)) err('ficha sin botón para pedir corrección o retiro');
    if (publicado && !/href="(mailto:[^"]*|https:\/\/[^"]*)"[^>]*data-pedir-retiro/.test(html)) err('el retiro de la ficha no lleva a un canal real (correo o formulario)');
  }
  if (rel.startsWith('lugares/') && !/data-sello-publico/.test(html)) err('ficha pública sin el aviso «dato público sin verificar»');
  if (modo === 'produccion' && rel === '404.html' && robots !== 'noindex, nofollow') err('404 debe ser noindex');
  if (robots === 'index, follow') indexables.push(canon[0]);
  for (const bloque of unico(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const d = JSON.parse(bloque);
      if (d['@context'] !== 'https://schema.org' || !d['@type']) err('JSON-LD sin @context o @type');
      if (d.aggregateRating || d.review) err('JSON-LD con reseñas o calificaciones (no permitido)');
      if (d.address && d.address.addressCountry !== 'PA') err('JSON-LD con país distinto de PA');
    } catch { err('JSON-LD que no se puede leer'); }
  }
  if (rel.startsWith('negocios/') && !/"@type":"BreadcrumbList"/.test(html)) err('ficha sin migas en JSON-LD');
  if (rel.startsWith('negocios/') && !/"dateModified":"\d{4}-\d{2}-\d{2}"/.test(html)) err('ficha sin dateModified');
}

const robotsTxt = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (modo === 'prueba') {
  if (!/Disallow: \/\s*$/m.test(robotsTxt)) errores.push('robots.txt de prueba debe bloquear todo');
  if (existsSync(join(dist, 'sitemap-index.xml'))) errores.push('la versión de prueba no debe tener sitemap');
} else {
  if (!robotsTxt.includes(`Sitemap: ${site}${base}sitemap-index.xml`)) errores.push('robots.txt sin Sitemap correcto');
  if (/Disallow: \/\s*$/m.test(robotsTxt)) errores.push('robots.txt de producción bloquea todo');
  const mapa = existsSync(join(dist, 'sitemap-0.xml')) ? readFileSync(join(dist, 'sitemap-0.xml'), 'utf8') : '';
  const urls = new Set(unico(mapa, /<loc>([^<]*)<\/loc>/g));
  for (const u of indexables) if (!urls.has(u)) errores.push(`sitemap no incluye ${u}`);
  for (const u of urls) if (!indexables.includes(u)) errores.push(`sitemap incluye una página no indexable: ${u}`);
}

console.log(`${paginas.length} páginas revisadas (${modo}), ${indexables.length} indexables.`);
if (errores.length) { console.error(`✗ ${errores.length} problema(s) de SEO:\n- ${errores.join('\n- ')}`); process.exit(1); }
console.log('✓ SEO: títulos, descripciones, canonical, robots, JSON-LD y sitemap correctos.');
