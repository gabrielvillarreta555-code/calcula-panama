// Uso: node scripts/verificar-enlaces.mjs <carpeta dist>
// Comprueba que cada enlace interno lleve a un archivo que existe y que los externos vayan solo a destinos esperados.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const base = process.env.BASE_PATH || '/conecta-cocle/';
const propio = (process.env.SITE_URL || 'https://gabrielvillarreta555-code.github.io/').replace(/\/$/, '');
const permitidos = [/^https:\/\/wa\.me\/507\d+\?text=/, /^https:\/\/www\.google\.com\/maps\//, /^https:\/\/maps\.app\.goo\.gl\//, /^tel:\+507\d+$/, /^mailto:/, /^https:\/\/docs\.google\.com\/forms\//, /^https:\/\/forms\.gle\//];
const errores = [];
const externos = new Map();
let internos = 0;

function recorrer(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) recorrer(p, out); else if (f.endsWith('.html')) out.push(p);
  }
  return out;
}

for (const p of recorrer(dist)) {
  const rel = relative(dist, p);
  const html = readFileSync(p, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  for (const [, attr, url] of html.matchAll(/\s(href|src)="([^"]*)"/g)) {
    let u = url.replaceAll('&amp;', '&');
    // Canonical y og:url apuntan al propio sitio con URL absoluta: se revisan como internas.
    if (u.startsWith(propio + base)) u = u.slice(propio.length);
    if (u.startsWith('#')) { if (u.length > 1 && !ids.has(u.slice(1))) errores.push(`${rel}: ancla rota ${u}`); continue; }
    if (/^(https?:|tel:|mailto:)/.test(u)) {
      if (!permitidos.some(re => re.test(u))) errores.push(`${rel}: enlace externo inesperado ${u}`);
      externos.set(u.split('?')[0], (externos.get(u.split('?')[0]) || 0) + 1);
      continue;
    }
    if (!u.startsWith(base)) { errores.push(`${rel}: ${attr} interno sin la base ${base}: ${u}`); continue; }
    internos++;
    const ruta = decodeURI(u.slice(base.length).split(/[?#]/)[0]);
    const destino = ruta === '' || ruta.endsWith('/') ? join(dist, ruta, 'index.html') : join(dist, ruta);
    if (!existsSync(destino)) errores.push(`${rel}: enlace roto ${u}`);
  }
}

console.log(`${internos} enlaces internos y ${[...externos.values()].reduce((a, b) => a + b, 0)} externos revisados.`);
if (errores.length) { console.error(`✗ ${errores.length} problema(s):\n- ${errores.join('\n- ')}`); process.exit(1); }
console.log('✓ Enlaces: todos los internos existen y los externos van a WhatsApp, Google Maps, teléfono o formularios.');
