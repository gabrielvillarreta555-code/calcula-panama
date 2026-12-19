// Pruebas del motor de búsqueda por necesidades (BLS-CC-003, secciones 2 y 13), con los datos de prueba.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { responder, interpretar, normalizar, raiz, fonetica, distancia, type Indice, type OfertaIndice } from '../src/lib/motor.ts';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const catalogo = leer('comercio/catalogo.json');
const rubros = new Map(leer('comercio/rubros.json').map((r: { slug: string; nombre: string }) => [r.slug, r.nombre]));
const { sectores } = leer('sectores.json');
const ofertas = leer('comercio/prueba/ofertas.json');
const refs = leer('comercio/prueba/establecimientos.json');
const lugares = leer('comercio/prueba/lugares.json');
const negocios = leer('negocios-prueba.json');

const est = new Map<string, { slug: string; nombre: string; sector: string; lugar?: string }>([
  ...negocios.map((n: any) => [n.id, { slug: n.slug, nombre: n.nombre, sector: n.sector }]),
  ...refs.map((e: any) => [e.id, { slug: e.slug, nombre: e.nombre, sector: e.sector, lugar: e.ubicacion.lugar }])
]);
const tipoLugar = new Map(lugares.map((l: any) => [l.id, l.tipo]));

const indice: Indice = {
  productos: catalogo.map((p: any) => ({
    id: p.id, slug: p.slug, nombre: p.nombre, tipo: p.tipo, rubro: p.rubro, rubroNombre: rubros.get(p.rubro),
    terminos: [p.nombre, ...p.sinonimos, rubros.get(p.rubro), ...p.etiquetas].map((t: string) => normalizar(t).split(' ').map(raiz).join(' ')),
    etiquetas: p.etiquetas,
    ofertas: ofertas.filter((o: any) => o.producto === p.id).map((o: any): OfertaIndice => {
      const e = est.get(o.establecimiento)!;
      return {
        id: o.id, est: e.slug, estNombre: e.nombre, relacion: o.establecimiento.startsWith('ep-') ? 'referencia' : 'registrado',
        sector: e.sector, sectorNombre: e.sector, donde: '', venta: o.venta, unidad: o.unidad,
        ...(e.lugar ? { lugar: e.lugar, lugarTipo: tipoLugar.get(e.lugar) as string } : {}),
        ...(o.precio ? { precio: o.precio.monto } : {}),
        disponibilidad: o.disponibilidad, comprobado: o.comprobado, evidencia: o.evidencia, fuentes: o.fuentes
      };
    })
  })),
  establecimientos: [...est.values()].map(e => ({ slug: e.slug, nombre: e.nombre, sector: e.sector, categoria: '', relacion: 'referencia' as const })),
  sectores
};

const primero = (q: string, f = {}) => responder(indice, q, f).productos[0];
const nombres = (q: string, f = {}) => responder(indice, q, f).productos.map(r => r.producto.id);

// Las nueve preguntas de ejemplo del documento BLS-CC-003
test('«¿Dónde puedo comprar una hamaca en Penonomé?»', () => {
  const r = primero('¿Dónde puedo comprar una hamaca en Penonomé?')!;
  assert.equal(r.producto.id, 'hamaca');
  assert.equal(r.ofertas.length, 2);
  assert.equal(r.ofertas[0]!.est, 'puesto-de-hamacas-ejemplo', 'lo comprobado en persona va primero');
});

test('«¿Dónde venden hamacas al por mayor?» filtra la venta al detal', () => {
  const r = primero('¿Dónde venden hamacas al por mayor?')!;
  assert.equal(r.producto.id, 'hamaca');
  assert.deepEqual(r.ofertas.map(o => o.venta), ['ambos']);
  assert.equal(r.filtradas, 1);
});

test('«¿Dónde puedo hacer una copia de llave?»', () => {
  assert.equal(primero('¿Dónde puedo hacer una copia de llave?')!.producto.id, 'copia-de-llaves');
});

test('«¿Dónde venden maíz por quintal?» prioriza la unidad pedida', () => {
  const c = interpretar('¿Dónde venden maíz por quintal?');
  assert.equal(c.unidad, 'quintal');
  const r = primero('¿Dónde venden maíz por quintal?')!;
  assert.equal(r.producto.id, 'maiz');
  assert.equal(r.ofertas[0]!.unidad, 'quintal');
});

test('«¿Dónde comprar semillas de maíz híbrido?»', () => {
  assert.equal(primero('¿Dónde comprar semillas de maíz híbrido?')!.producto.id, 'semilla-maiz-hibrido');
});

test('«¿Dónde venden madera por medida?»', () => {
  assert.equal(primero('¿Dónde venden madera por medida?')!.producto.id, 'madera');
});

test('«¿Dónde puedo reparar una nevera?»', () => {
  const r = primero('¿Dónde puedo reparar una nevera?')!;
  assert.equal(r.producto.id, 'reparacion-nevera');
  assert.equal(r.ofertas.length, 1);
});

test('«¿Dónde venden repuestos de motos?»', () => {
  assert.equal(primero('¿Dónde venden repuestos de motos?')!.producto.id, 'repuestos-moto');
});

test('«¿Dónde comprar productos económicos al por mayor?»', () => {
  const ids = nombres('¿Dónde comprar productos económicos al por mayor?');
  assert.ok(ids.includes('abarrotes-mayor') && ids.includes('desechables-mayor'), ids.join(','));
  for (const r of responder(indice, 'productos económicos al por mayor').productos) assert.ok(r.ofertas.every(o => o.venta !== 'detal'));
});

// Sinónimos, plurales y errores de ortografía
test('sinónimos', () => {
  assert.equal(primero('chinchorro')!.producto.id, 'hamaca');
  assert.equal(primero('arreglar refri')!.producto.id, 'reparacion-nevera');
  assert.equal(primero('duplicado de llaves')!.producto.id, 'copia-de-llaves');
  assert.equal(primero('tablas y cuartones')!.producto.id, 'madera');
  assert.equal(primero('piezas para motocicleta')!.producto.id, 'repuestos-moto');
});

test('errores de ortografía comunes', () => {
  assert.equal(primero('amaca')!.producto.id, 'hamaca');
  assert.equal(primero('jamaca')!.producto.id, 'hamaca');
  assert.equal(primero('nebera')!.producto.id, 'reparacion-nevera');
  assert.equal(primero('yave')!.producto.id, 'copia-de-llaves');
  assert.equal(primero('mais')!.producto.id, 'maiz');
  assert.equal(primero('repuetos de moto')!.producto.id, 'repuestos-moto');
  assert.equal(primero('semento')!.producto.id, 'cemento');
});

test('ubicación: sector y mercado', () => {
  const c = interpretar('hamacas en Pajonal', sectores);
  assert.equal(c.sector, 'pajonal');
  assert.deepEqual(primero('hamacas en Pajonal')!.ofertas.map(o => o.est), ['sombreros-y-artesanias-ejemplo']);
  const m = primero('hamacas en el mercado')!;
  assert.deepEqual(m.ofertas.map(o => o.est), ['puesto-de-hamacas-ejemplo']);
});

test('solo la intención: «¿dónde venden al por mayor?»', () => {
  const r = responder(indice, '¿dónde venden al por mayor?');
  assert.ok(r.productos.length >= 3);
  assert.ok(r.productos.every(p => p.ofertas.every(o => o.venta !== 'detal')));
});

test('búsqueda por nombre del establecimiento', () => {
  assert.deepEqual(responder(indice, 'aserradero ejemplo').establecimientos.map(e => e.slug), ['aserradero-ejemplo']);
});

test('sin resultados: no inventa nada y sugiere palabras cercanas', () => {
  const r = responder(indice, '¿Dónde venden helicópteros?');
  assert.deepEqual(r.productos, []);
  assert.deepEqual(r.establecimientos, []);
  const s = responder(indice, 'hamakass');
  assert.ok(s.productos.length > 0 || s.sugerencias.length > 0);
});

test('producto conocido sin lugares comprobados devuelve el producto sin ofertas', () => {
  const r = primero('alimento para gallinas')!;
  assert.equal(r.producto.id, 'alimento-animales');
  assert.equal(r.ofertas.length, 0);
});

test('una oferta pendiente de comprobación se devuelve con su estado, sin esconderlo', () => {
  const r = primero('abono')!;
  assert.equal(r.ofertas[0]!.evidencia, 'pendiente');
});

test('lo comprobado va antes que lo pendiente y lo desactualizado', async () => {
  const { ordenarOfertas } = await import('../src/lib/motor.ts');
  const base = { est: '', estNombre: '', relacion: 'referencia' as const, sector: '', sectorNombre: '', donde: '', venta: 'detal' as const, unidad: 'unidad', disponibilidad: 'habitual', comprobado: '2026-12-01', fuentes: [] };
  const orden = ordenarOfertas([
    { ...base, id: 'a', evidencia: 'pendiente', comprobado: '2026-12-18' },
    { ...base, id: 'b', evidencia: 'desactualizado' },
    { ...base, id: 'c', evidencia: 'comunidad-revisado' },
    { ...base, id: 'd', evidencia: 'comprobado-presencial' }
  ], interpretar('x'));
  assert.deepEqual(orden.map(o => o.id), ['d', 'c', 'b', 'a']);
});

test('piezas del motor', () => {
  assert.equal(raiz('motores'), 'motor');
  assert.equal(raiz('llaves'), 'llave');
  assert.equal(raiz('maices'), 'maiz');
  assert.equal(fonetica('hamaca'), fonetica('amaca'));
  assert.equal(fonetica('nevera'), fonetica('nebera'));
  assert.equal(fonetica('llave'), fonetica('yave'));
  assert.equal(distancia('repuesto', 'repueto'), 1);
  assert.equal(distancia('abcde', 'xyzuv', 2), 3);
});
