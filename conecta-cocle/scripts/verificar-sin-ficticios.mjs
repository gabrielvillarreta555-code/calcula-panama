// Uso: node scripts/verificar-sin-ficticios.mjs <carpeta dist de producción>
// BLS-CC-003, sección 13: comprueba que ningún dato de prueba aparezca en la compilación de producción,
// buscando cada id, slug y nombre de los archivos de prueba en todo el HTML, JS y XML generados.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist-produccion';
const leer = r => JSON.parse(readFileSync(new URL(`../src/data/${r}`, import.meta.url), 'utf8'));
const prueba = [
  ...leer('negocios-prueba.json'),
  ...['lugares', 'establecimientos', 'ofertas', 'fuentes'].flatMap(f => leer(`comercio/prueba/${f}.json`)),
  ...Object.values(leer('comercio/prueba/publico.json')).flat()
];
const huellas = new Set();
for (const x of prueba) {
  for (const k of ['id', 'slug', 'nombre', 'descripcion']) if (typeof x[k] === 'string' && x[k].length >= 6) huellas.add(x[k]);
  if (x.contacto?.whatsapp) huellas.add(x.contacto.whatsapp);
  if (x.contacto?.telefono) huellas.add(x.contacto.telefono);
}
huellas.add('Versión de prueba');
huellas.add('ficticio');

const archivos = [];
(function recorrer(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) recorrer(p);
    else if (/\.(html|js|xml|txt|json)$/.test(f)) archivos.push(p);
  }
})(dist);

const hallazgos = [];
for (const a of archivos) {
  const t = readFileSync(a, 'utf8');
  for (const h of huellas) if (t.includes(h)) hallazgos.push(`${relative(dist, a)}: contiene «${h}»`);
}
console.log(`${archivos.length} archivos de producción revisados contra ${huellas.size} huellas de datos de prueba.`);
if (hallazgos.length) { console.error(`✗ Datos de prueba en producción:\n- ${hallazgos.slice(0, 50).join('\n- ')}`); process.exit(1); }
console.log('✓ Ningún dato de prueba aparece en la compilación de producción.');
