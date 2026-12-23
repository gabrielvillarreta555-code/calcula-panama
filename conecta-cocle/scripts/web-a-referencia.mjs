// Uso: node scripts/web-a-referencia.mjs decision.json [--escribir]
// Convierte un candidato de revision/sitios.json (lo que un negocio publica en su propio sitio) en una
// referencia editorial con evidencia «publicado-establecimiento», después de que una persona lo revisó.
// decision.json: { "url": "https://…", "categoria": "agropecuarias", "sector": "penonome-cabecera",
//   "tipo": "tienda", "referencias": "si el sitio da la dirección en texto",
//   "productos": [{ "producto": "Maíz en grano", "venta": "mayor", "unidad": "quintal", "precio": 27.5 }] }
// Solo productos que el sitio realmente publica. Sin teléfonos: una referencia no publica contactos.
import { readFileSync, writeFileSync } from 'node:fs';
import { candidatoAReferencia } from '../src/lib/sitios.mjs';
import { validarNegocios } from '../src/lib/validacion.mjs';
import { validarComercio } from '../src/lib/comercio.mjs';

const [archivo] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const escribir = process.argv.includes('--escribir');
const ruta = r => new URL(`../src/data/${r}`, import.meta.url);
const leer = r => JSON.parse(readFileSync(ruta(r), 'utf8'));
const hoy = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);

const d = JSON.parse(readFileSync(archivo, 'utf8'));
const candidatos = JSON.parse(readFileSync('revision/sitios.json', 'utf8'));
const c = candidatos.find(x => x.url === d.url);
if (!c) { console.error(`✗ ${d.url} no está en revision/sitios.json: corre antes scripts/revisar-sitios.mjs.`); process.exit(1); }
if (c.estado !== 'con datos' && !d.referencias) { console.error(`✗ El sitio ${c.estado}: sin datos estructurados no hay de dónde sacar la ficha.`); process.exit(1); }

const catalogo = leer('comercio/catalogo.json');
const r = candidatoAReferencia(c, { catalogo, ...d });
if (r.errores.length) { console.error(`✗ ${r.errores.join('\n✗ ')}`); process.exit(1); }

const negocios = leer('negocios.json');
const comercio = {
  catalogo, rubros: leer('comercio/rubros.json'), lugares: leer('comercio/produccion/lugares.json'),
  establecimientos: [...leer('comercio/produccion/establecimientos.json'), r.referencia],
  ofertas: [...leer('comercio/produccion/ofertas.json'), ...r.ofertas],
  fuentes: [...leer('comercio/produccion/fuentes.json'), r.fuente],
  negocios, categorias: leer('categorias.json'), sectores: leer('sectores.json').sectores
};
const errores = [...validarNegocios(negocios, { modo: 'produccion', categorias: comercio.categorias, sectores: comercio.sectores, hoy }), ...validarComercio(comercio, { modo: 'produccion', hoy })];
if (errores.length) { console.error(`✗ ${errores.length} error(es):\n- ${errores.join('\n- ')}`); process.exit(1); }
console.log(JSON.stringify({ referencia: r.referencia, fuente: r.fuente, ofertas: r.ofertas }, null, 2));
if (!escribir) { console.log('✓ Válido. Revísalo y vuelve a correrlo con --escribir para agregarlo.'); process.exit(0); }
for (const [f, v] of [['establecimientos', comercio.establecimientos], ['ofertas', comercio.ofertas], ['fuentes', comercio.fuentes]]) writeFileSync(ruta(`comercio/produccion/${f}.json`), JSON.stringify(v, null, 2) + '\n');
console.log('✓ Agregado. Siguiente: npm run build:todo && npm run verificar. Nada se publica sin el sí de Gabriel.');
