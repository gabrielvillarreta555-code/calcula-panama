// Uso: node scripts/revisar-sitios.mjs [--salida revision/sitios.json]
// Lee la página principal de cada ficha pública que tenga web https, solo si su robots.txt lo permite,
// y extrae lo que el negocio publica en JSON-LD (productos con precio, horario). Escribe una lista de
// candidatos para que una persona la revise y, si corresponde, la convierta en ofertas con evidencia
// «publicado-establecimiento» y su fuente. Nada se publica solo. Una petición por sitio, con pausa.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { extraerJsonLd, permitidoPorRobots } from '../src/lib/sitios.mjs';

const args = process.argv.slice(2);
const i = args.indexOf('--salida');
const salida = i >= 0 ? args[i + 1] : 'revision/sitios.json';
const { fichas } = JSON.parse(readFileSync(new URL('../src/data/comercio/produccion/publico.json', import.meta.url), 'utf8'));
const UA = 'ConectaCocle-revisor/0.4';
const pausa = ms => new Promise(r => setTimeout(r, ms));
const hoy = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);

const candidatos = [];
for (const f of fichas.filter(x => x.web && !x.reemplazadaPor)) {
  const url = new URL(f.web);
  const registro = { ficha: f.id, nombre: f.nombre, url: url.href, leido: hoy };
  try {
    const robots = await fetch(new URL('/robots.txt', url), { headers: { 'User-Agent': UA } });
    if (robots.ok && !permitidoPorRobots(await robots.text(), url.pathname)) { candidatos.push({ ...registro, estado: 'robots.txt no lo permite' }); continue; }
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!r.ok) { candidatos.push({ ...registro, estado: `respondió ${r.status}` }); continue; }
    const datos = extraerJsonLd(await r.text());
    candidatos.push({ ...registro, estado: datos.productos.length || Object.keys(datos.negocio).length ? 'con datos' : 'sin datos estructurados', ...datos });
  } catch (e) {
    candidatos.push({ ...registro, estado: `no se pudo leer (${e.message})` });
  }
  await pausa(2000);
}
mkdirSync(dirname(salida), { recursive: true });
writeFileSync(salida, JSON.stringify(candidatos, null, 2) + '\n');
console.log(`${candidatos.length} sitios revisados; ${candidatos.filter(c => c.estado === 'con datos').length} con datos estructurados. Lista para revisar: ${salida}`);
