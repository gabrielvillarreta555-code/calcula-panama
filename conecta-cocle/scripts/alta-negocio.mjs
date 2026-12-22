// Uso: node scripts/alta-negocio.mjs altas/mi-negocio.json            (solo revisa y muestra el resultado)
//      node scripts/alta-negocio.mjs altas/mi-negocio.json --escribir (lo agrega a los datos de producción)
//
// Da de alta un negocio real a partir de su hoja de alta (ver docs/plantillas/alta-negocio.json).
// Antes de escribir valida TODO con las reglas de producción: autorización escrita por cada dato de
// contacto (Ley 81 de 2019), productos del catálogo, fechas, sin datos de prueba. Las hojas de alta
// llevan datos personales: viven en altas/, que está fuera de git, y nunca se suben al repositorio.
// Escribir no publica: el sitio se publica solo con el sí de Gabriel.
import { readFileSync, writeFileSync } from 'node:fs';
import { convertirAlta } from '../src/lib/alta.mjs';
import { validarNegocios } from '../src/lib/validacion.mjs';
import { validarComercio } from '../src/lib/comercio.mjs';
import { validarPublico } from '../src/lib/publico.mjs';

const [archivo] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const escribir = process.argv.includes('--escribir');
if (!archivo) { console.error('Indica la hoja de alta: node scripts/alta-negocio.mjs altas/negocio.json'); process.exit(1); }

const ruta = r => new URL(`../src/data/${r}`, import.meta.url);
const leer = r => JSON.parse(readFileSync(ruta(r), 'utf8'));
const guardar = (r, d) => writeFileSync(ruta(r), JSON.stringify(d, null, 2) + '\n');
const hoy = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);

const negocios = leer('negocios.json');
const comercio = {
  catalogo: leer('comercio/catalogo.json'), rubros: leer('comercio/rubros.json'),
  lugares: leer('comercio/produccion/lugares.json'), establecimientos: leer('comercio/produccion/establecimientos.json'),
  ofertas: leer('comercio/produccion/ofertas.json'), fuentes: leer('comercio/produccion/fuentes.json'),
  categorias: leer('categorias.json'), sectores: leer('sectores.json').sectores
};
const publico = leer('comercio/produccion/publico.json');

const alta = JSON.parse(readFileSync(archivo, 'utf8'));
const r = convertirAlta(alta, {
  catalogo: comercio.catalogo,
  idsExistentes: [...negocios, ...comercio.establecimientos].map(x => x.id),
  slugsExistentes: [...negocios, ...comercio.establecimientos, ...publico.fichas].map(x => x.slug)
});
if (r.errores.length) { console.error(`✗ La hoja de alta tiene ${r.errores.length} problema(s):\n- ${r.errores.join('\n- ')}`); process.exit(1); }

// Si el negocio reclamó una ficha pública, esa ficha se marca como reemplazada.
if (alta.fichaPublica) {
  const f = publico.fichas.find(x => x.id === alta.fichaPublica);
  if (!f) { console.error(`✗ No existe la ficha pública «${alta.fichaPublica}».`); process.exit(1); }
  f.reemplazadaPor = r.negocio.id;
}

const nuevos = [...negocios, r.negocio];
const nuevoComercio = { ...comercio, negocios: nuevos, fuentes: [...comercio.fuentes, r.fuente], ofertas: [...comercio.ofertas, ...r.ofertas] };
const errores = [
  ...validarNegocios(nuevos, { modo: 'produccion', categorias: comercio.categorias, sectores: comercio.sectores, hoy }),
  ...validarComercio(nuevoComercio, { modo: 'produccion', hoy }),
  ...validarPublico(publico, { modo: 'produccion', hoy, mapeo: leer('comercio/mapeo-osm.json'), catalogo: comercio.catalogo, categorias: comercio.categorias, sectores: comercio.sectores, idsEstablecimientos: new Set([...nuevos, ...comercio.establecimientos].map(x => x.id)) })
];
if (errores.length) { console.error(`✗ No se puede dar de alta: ${errores.length} error(es)\n- ${errores.join('\n- ')}`); process.exit(1); }

console.log(`✓ ${r.negocio.nombre} (${r.negocio.id}) es válido: ${r.ofertas.length} producto(s) o servicio(s), datos publicables: ${r.negocio.autorizacion.campos.join(', ') || 'ninguno de contacto'}.`);
if (!escribir) { console.log(JSON.stringify({ negocio: r.negocio, fuente: r.fuente, ofertas: r.ofertas }, null, 2)); console.log('Revisa y vuelve a correrlo con --escribir para agregarlo.'); process.exit(0); }
guardar('negocios.json', nuevos);
guardar('comercio/produccion/fuentes.json', nuevoComercio.fuentes);
guardar('comercio/produccion/ofertas.json', nuevoComercio.ofertas);
if (alta.fichaPublica) guardar('comercio/produccion/publico.json', publico);
console.log('Agregado a los datos de producción. Siguiente: npm run build:todo && npm run verificar. Nada se publica sin el sí de Gabriel.');
