// Uso:
//   node scripts/importar-osm.mjs                         descarga de Overpass (necesita salida a overpass-api.de)
//   node scripts/importar-osm.mjs --archivo respuesta.json  convierte una respuesta de Overpass ya guardada
//   node scripts/importar-osm.mjs --consulta              solo imprime la consulta de Overpass
// Opciones: --fecha AAAA-MM-DD (por defecto hoy en Panamá), --salida ruta (por defecto produccion/publico.json).
//
// Convierte comercios con nombre del distrito de Penonomé en fichas públicas: nombre, tipo de tienda,
// coordenadas, dirección, horario y web https. Nunca copia teléfonos, correos, WhatsApp ni nombres de
// dueños u operadores. Conserva los precios oficiales y las fichas ya reclamadas (reemplazadaPor).
// Los datos de OpenStreetMap son © colaboradores de OpenStreetMap, bajo la licencia ODbL 1.0: la base
// resultante se comparte con la misma licencia (ver docs/DATOS-PUBLICOS.md).
import { readFileSync, writeFileSync } from 'node:fs';
import { convertirOverpass, consultaOverpass, limitesDesdeOverpass, validarPublico, LICENCIA_OSM } from '../src/lib/publico.mjs';

const args = process.argv.slice(2);
const opcion = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const leer = r => JSON.parse(readFileSync(new URL(`../src/data/${r}`, import.meta.url), 'utf8'));

if (args.includes('--consulta')) { console.log(consultaOverpass()); process.exit(0); }

const fecha = opcion('--fecha') ?? new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
const salida = new URL(opcion('--salida') ?? '../src/data/comercio/produccion/publico.json', import.meta.url);
const SERVIDOR = 'https://overpass-api.de/api/interpreter';

let json;
if (opcion('--archivo')) {
  json = JSON.parse(readFileSync(opcion('--archivo'), 'utf8'));
} else {
  // Una sola consulta, con identificación, como pide la política de uso de Overpass.
  const r = await fetch(SERVIDOR, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'ConectaCocle-importador/0.4' },
    body: new URLSearchParams({ data: consultaOverpass() })
  });
  if (!r.ok) { console.error(`Overpass respondió ${r.status}. Prueba más tarde o usa --archivo.`); process.exit(1); }
  json = await r.json();
}

const { sectores } = leer('sectores.json');
const mapeo = leer('comercio/mapeo-osm.json');
const fuenteId = `osm-${fecha}`;
const limites = limitesDesdeOverpass(json, sectores);
const { fichas, descartados } = convertirOverpass(json, { fecha, fuente: fuenteId, mapeo, limites });

const anterior = JSON.parse(readFileSync(salida, 'utf8'));
// Una ficha que ya reclamó su dueño sigue marcada como reemplazada.
const reclamadas = new Map(anterior.fichas.filter(f => f.reemplazadaPor).map(f => [f.id, f.reemplazadaPor]));
for (const f of fichas) if (reclamadas.has(f.id)) f.reemplazadaPor = reclamadas.get(f.id);
// Las que su dueño pidió quitar no vuelven, aunque sigan en OpenStreetMap.
const retiradas = new Set(anterior.retiradas ?? []);
const sinRetiradas = fichas.filter(f => !retiradas.has(f.id));

// Freno (orden de Gabriel, 24 dic 2026): no se suman establecimientos nuevos en masa hasta cerrar la
// auditoría de las 362 fichas. Actualizar las que ya están sí se puede. Ver docs/auditoria/.
const yaEstaban = new Set([...anterior.fichas.map(f => f.id), ...retiradas]);
const nuevas = sinRetiradas.filter(f => !yaEstaban.has(f.id));
if (nuevas.length && !process.argv.includes('--permitir-nuevas')) {
  console.error(`✗ La descarga trae ${nuevas.length} establecimientos nuevos. Están en pausa hasta terminar la auditoría.`);
  console.error('  Para actualizar solo las fichas que ya existen, nada cambia. Para sumar nuevas, hace falta el sí de Gabriel y --permitir-nuevas.');
  process.exit(1);
}

const nuevo = {
  fuentes: [{
    id: fuenteId, tipo: 'fuente-publica',
    descripcion: `OpenStreetMap: comercios con nombre del distrito de Penonomé, descargados el ${fecha}`,
    fecha, url: LICENCIA_OSM.url, licencia: LICENCIA_OSM.codigo, credito: LICENCIA_OSM.credito
  }],
  fichas: sinRetiradas,
  precios: anterior.precios ?? [],
  retiradas: [...retiradas]
};

const negocios = leer('negocios.json');
const establecimientos = leer('comercio/produccion/establecimientos.json');
const errores = validarPublico(nuevo, {
  modo: 'produccion', hoy: fecha, mapeo, catalogo: leer('comercio/catalogo.json'), categorias: leer('categorias.json'), sectores,
  idsEstablecimientos: new Set([...negocios.map(n => n.id), ...establecimientos.map(e => e.id)])
});
if (errores.length) { console.error(`✗ ${errores.length} error(es):\n- ${errores.slice(0, 30).join('\n- ')}`); process.exit(1); }

writeFileSync(salida, JSON.stringify(nuevo, null, 2) + '\n');
const conSector = sinRetiradas.filter(f => f.sector).length;
console.log(`✓ ${sinRetiradas.length} fichas (${conSector} con corregimiento, ${limites.length} límites leídos).`);
console.log(`  Descartados: ${descartados.sinNombre} sin nombre, ${descartados.sinTipoConocido} de tipos que no usamos, ${descartados.sinUbicacion} sin ubicación, ${descartados.fueraDeCocle} fuera de Coclé.`);
