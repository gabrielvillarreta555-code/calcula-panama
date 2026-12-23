// Uso: node scripts/revisar-sitios.mjs [--lista sitios.txt] [--salida revision/sitios.json]
//   --lista: un archivo con una dirección https por línea, de sitios o páginas que publica el propio
//            negocio (los que encuentren Gabriel o Mare). Se suman a las webs de las fichas públicas.
//            Nada de redes sociales ni Google Maps: sus condiciones no permiten copiarlas.
// Lee la página principal de cada ficha pública que tenga web https, solo si su robots.txt lo permite,
// y extrae lo que el negocio publica en JSON-LD (productos con precio, horario). Escribe una lista de
// candidatos para que una persona la revise y, si corresponde, la convierta en ofertas con evidencia
// «publicado-establecimiento» y su fuente. Nada se publica solo. Una petición por sitio, con pausa.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { extraerJsonLd, extraerMeta, permitidoPorRobots } from '../src/lib/sitios.mjs';

const args = process.argv.slice(2);
const i = args.indexOf('--salida');
const salida = i >= 0 ? args[i + 1] : 'revision/sitios.json';
const j = args.indexOf('--lista');
const PROHIBIDOS = /(^|\.)(facebook|instagram|tiktok|x|twitter|google|goo\.gl|maps\.app\.goo\.gl|wa\.me|whatsapp)\./i;
const { fichas } = JSON.parse(readFileSync(new URL('../src/data/comercio/produccion/publico.json', import.meta.url), 'utf8'));
const UA = 'ConectaCocle-revisor/0.4';
const pausa = ms => new Promise(r => setTimeout(r, ms));
const hoy = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);

const candidatos = [];
const objetivos = fichas.filter(x => x.web && !x.reemplazadaPor).map(f => ({ ficha: f.id, nombre: f.nombre, url: f.web }));
if (j >= 0) {
  for (const linea of readFileSync(args[j + 1], 'utf8').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'))) {
    let u;
    try { u = new URL(linea); } catch { console.error(`Se salta «${linea}»: no es una dirección.`); continue; }
    if (u.protocol !== 'https:') { console.error(`Se salta ${linea}: solo https.`); continue; }
    if (PROHIBIDOS.test(u.hostname + '.')) { console.error(`Se salta ${linea}: redes sociales y mapas no se copian.`); continue; }
    objetivos.push({ nombre: u.hostname, url: u.href });
  }
}

for (const o of objetivos) {
  const url = new URL(o.url);
  const registro = { ...(o.ficha ? { ficha: o.ficha } : {}), nombre: o.nombre, url: url.href, leido: hoy };
  try {
    const robots = await fetch(new URL('/robots.txt', url), { headers: { 'User-Agent': UA } });
    if (robots.ok && !permitidoPorRobots(await robots.text(), url.pathname)) { candidatos.push({ ...registro, estado: 'robots.txt no lo permite' }); continue; }
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!r.ok) { candidatos.push({ ...registro, estado: `respondió ${r.status}` }); continue; }
    const html = await r.text();
    const datos = extraerJsonLd(html);
    candidatos.push({ ...registro, estado: datos.productos.length || Object.keys(datos.negocio).length ? 'con datos' : 'sin datos estructurados', ...datos, meta: extraerMeta(html) });
  } catch (e) {
    candidatos.push({ ...registro, estado: `no se pudo leer (${e.message})` });
  }
  await pausa(2000);
}
mkdirSync(dirname(salida), { recursive: true });
writeFileSync(salida, JSON.stringify(candidatos, null, 2) + '\n');
console.log(`${candidatos.length} sitios revisados; ${candidatos.filter(c => c.estado === 'con datos').length} con datos estructurados. Lista para revisar: ${salida}`);
