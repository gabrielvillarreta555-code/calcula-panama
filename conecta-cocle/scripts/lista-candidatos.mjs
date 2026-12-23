// Uso: node scripts/lista-candidatos.mjs [categoria] [--salida archivo.csv]
// Saca de las fichas públicas (OpenStreetMap) la lista de negocios de una categoría para visitarlos en la
// validación. Solo datos públicos del comercio: nombre, tipo, corregimiento, dirección, horario y enlaces.
// Nunca teléfonos ni nombres de personas. Datos © colaboradores de OpenStreetMap, licencia ODbL.
import { readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const categoria = args.find(a => !a.startsWith('--')) ?? 'ferreterias-y-construccion';
const i = args.indexOf('--salida');
const salida = i >= 0 ? args[i + 1] : `docs/plantillas/candidatos-${categoria}.csv`;
const leer = r => JSON.parse(readFileSync(new URL(`../src/data/${r}`, import.meta.url), 'utf8'));
const { fichas, retiradas = [] } = leer('comercio/produccion/publico.json');
const sectores = new Map(leer('sectores.json').sectores.map(s => [s.slug, s.nombre]));
const clases = new Map(leer('comercio/mapeo-osm.json').map(m => [m.etiqueta, m.clase]));
const base = (process.env.SITE_URL || 'https://gabrielvillarreta555-code.github.io/') + (process.env.BASE_PATH || '/conecta-cocle/').replace(/^\//, '');

const csv = v => /[",\n]/.test(String(v ?? '')) ? `"${String(v).replace(/"/g, '""')}"` : String(v ?? '');
const filas = fichas
  .filter(f => f.categoria === categoria && !f.reemplazadaPor && !retiradas.includes(f.id))
  .sort((a, b) => (sectores.get(a.sector) ?? '').localeCompare(sectores.get(b.sector) ?? '', 'es') || a.nombre.localeCompare(b.nombre, 'es'))
  .map((f, n) => [n + 1, f.nombre, clases.get(f.etiqueta), sectores.get(f.sector) ?? 'sin confirmar', f.direccion ?? '', f.horario ?? '',
    `https://www.google.com/maps/search/?api=1&query=${f.ubicacion.lat}%2C${f.ubicacion.lng}`, `https://www.openstreetmap.org/${f.osm.tipo}/${f.osm.id}`, `${base}lugares/${f.slug}/`,
    '', '', '', '']);
const cabecera = ['n', 'nombre', 'tipo', 'corregimiento', 'direccion_segun_mapa', 'horario_segun_mapa', 'como_llegar', 'corregir_en_osm', 'ficha_en_conecta', 'visitado', 'respuesta', 'autorizacion', 'notas'];
writeFileSync(salida, ['# Datos del mapa © colaboradores de OpenStreetMap (ODbL). Sin verificar: confírmalos en la visita.', cabecera.join(','), ...filas.map(r => r.map(csv).join(','))].join('\n') + '\n');
console.log(`${filas.length} candidatos de «${categoria}» en ${salida}`);
