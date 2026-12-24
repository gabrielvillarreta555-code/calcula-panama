// Modelo de datos comerciales y reglas de publicación (BLS-CC-003, secciones 4, 5, 6, 10, 11 y 13).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validarComercio, planPublicacion, evidenciaVigente, ofertaComprobada } from '../src/lib/comercio.mjs';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const base = {
  catalogo: leer('comercio/catalogo.json'), rubros: leer('comercio/rubros.json'),
  categorias: leer('categorias.json'), sectores: leer('sectores.json').sectores
};
const prueba = {
  ...base, negocios: leer('negocios-prueba.json'),
  lugares: leer('comercio/prueba/lugares.json'), establecimientos: leer('comercio/prueba/establecimientos.json'),
  ofertas: leer('comercio/prueba/ofertas.json'), fuentes: leer('comercio/prueba/fuentes.json')
};
const produccion = {
  ...base, negocios: leer('negocios.json'),
  lugares: leer('comercio/produccion/lugares.json'), establecimientos: leer('comercio/produccion/establecimientos.json'),
  ofertas: leer('comercio/produccion/ofertas.json'), fuentes: leer('comercio/produccion/fuentes.json')
};
const HOY = '2026-12-19';
const opc = (modo: 'produccion' | 'prueba') => ({ modo, hoy: HOY });

// Un conjunto real mínimo, para probar reglas de producción sin datos de prueba.
const fuente = { id: 'f-2026-12-20-visita', tipo: 'visita', descripcion: 'Visita al Mercado Público', fecha: '2026-12-18' };
const lugar = { id: 'l-mercado', slug: 'mercado-publico', nombre: 'Mercado Público', tipo: 'mercado', sector: 'penonome-cabecera', plantas: ['Planta baja', 'Planta alta'], fuentes: [fuente.id], actualizado: '2026-12-18' };
const puesto = { id: 'e-puesto-14', slug: 'puesto-de-hamacas', nombre: 'Puesto de hamacas', tipo: 'puesto', categoria: 'artesanias', sector: 'penonome-cabecera', ubicacion: { lugar: 'l-mercado', planta: 'Planta alta', local: 'Puesto 14', fuente: fuente.id }, actualizado: '2026-12-18', fuentes: [fuente.id] };
const oferta = { id: 'o-1', producto: 'hamaca', establecimiento: 'e-puesto-14', venta: 'ambos', unidad: 'unidad', disponibilidad: 'confirmada', comprobado: '2026-12-18', evidencia: 'comprobado-presencial', fuentes: [fuente.id] };
const real = { ...produccion, fuentes: [fuente], lugares: [lugar], establecimientos: [puesto], ofertas: [oferta] };

test('los datos del repositorio son válidos en su modo', () => {
  assert.deepEqual(validarComercio(prueba, opc('prueba')), []);
  assert.deepEqual(validarComercio(produccion, opc('produccion')), []);
  assert.deepEqual(validarComercio(real, opc('produccion')), []);
});

test('sección 13: los datos de prueba no pasan en producción', () => {
  const errores = validarComercio({ ...prueba, negocios: [] , ofertas: [] }, opc('produccion'));
  assert.ok(errores.some(e => e.includes('no puede salir en producción')));
  assert.ok(errores.some(e => e.includes('id de prueba')));
  const disfrazado = { ...real, establecimientos: [{ ...puesto, nombre: 'Puesto de hamacas (ejemplo)' }] };
  assert.ok(validarComercio(disfrazado, opc('produccion')).some(e => e.includes('parece de prueba')));
});

test('sección 3: no se publican ubicaciones sin fuente ni plantas que no existen', () => {
  const sinFuente = { ...real, establecimientos: [{ ...puesto, ubicacion: { ...puesto.ubicacion, fuente: undefined } }] };
  assert.ok(validarComercio(sinFuente, opc('produccion')).some(e => e.includes('no inventar')));
  const plantaRara = { ...real, establecimientos: [{ ...puesto, ubicacion: { ...puesto.ubicacion, planta: 'Sótano' } }] };
  assert.ok(validarComercio(plantaRara, opc('produccion')).some(e => e.includes('no existe en Mercado Público')));
  const pasilloSinLugar = { ...real, establecimientos: [{ ...puesto, ubicacion: { pasillo: 'Pasillo 2', referencias: 'x', fuente: fuente.id } }] };
  assert.ok(validarComercio(pasilloSinLugar, opc('produccion')).some(e => e.includes('sin lugar')));
});

test('sección 5 y 10: una referencia editorial no publica teléfonos ni datos de personas', () => {
  const conTelefono = { ...real, establecimientos: [{ ...puesto, contacto: { whatsapp: '50761234567' }, dueno: 'Juan' }] };
  const e = validarComercio(conTelefono, opc('produccion'));
  assert.ok(e.some(x => x.includes('«contacto»')));
  assert.ok(e.some(x => x.includes('«dueno»')));
});

test('sección 6: la evidencia necesita la fuente que le corresponde', () => {
  const malo = { ...real, ofertas: [{ ...oferta, evidencia: 'confirmado-propietario' }] };
  assert.ok(validarComercio(malo, opc('produccion')).some(e => e.includes('necesita una fuente de tipo propietario')));
  const confirmadaSinVisita = { ...real, fuentes: [{ ...fuente, tipo: 'comunidad' }], ofertas: [{ ...oferta, evidencia: 'comunidad-revisado' }] };
  assert.ok(validarComercio(confirmadaSinVisita, opc('produccion')).some(e => e.includes('«confirmada» necesita')));
  const desactualizadoGuardado = { ...real, ofertas: [{ ...oferta, evidencia: 'desactualizado' }] };
  assert.ok(validarComercio(desactualizadoGuardado, opc('produccion')).some(e => e.includes('se calcula solo')));
});

test('sección 4: producto del catálogo, unidad, precio y venta válidos', () => {
  const e = validarComercio({ ...real, ofertas: [{ ...oferta, producto: 'helicoptero', unidad: 'tonelada', venta: 'regalado', precio: { monto: -3 } }] }, opc('produccion'));
  for (const t of ['producto desconocido', 'unidad desconocida', 'venta debe ser', 'precio inválido']) assert.ok(e.some(x => x.includes(t)), t);
});

test('fechas: nada en el futuro', () => {
  const e = validarComercio({ ...real, ofertas: [{ ...oferta, comprobado: '2027-01-05' }] }, opc('produccion'));
  assert.ok(e.some(x => x.includes('futura')));
});

test('vigencia: a los 6 meses un dato pasa a «posiblemente desactualizado»', () => {
  assert.equal(evidenciaVigente({ ...oferta, comprobado: '2026-06-19' }, HOY), 'desactualizado');
  assert.equal(evidenciaVigente({ ...oferta, comprobado: '2026-06-20' }, HOY), 'comprobado-presencial');
  assert.equal(evidenciaVigente({ ...oferta, evidencia: 'pendiente', comprobado: '2025-01-01' }, HOY), 'pendiente');
  assert.equal(ofertaComprobada({ ...oferta, evidencia: 'pendiente' }, HOY), false);
});

test('sección 11: páginas solo con información suficiente; indexar con dos establecimientos comprobados', () => {
  const plan = planPublicacion(prueba, HOY);
  assert.deepEqual(plan.productos.get('hamaca'), { generar: true, indexar: true, establecimientos: 2 });
  assert.deepEqual(plan.productos.get('reparacion-nevera'), { generar: true, indexar: false, establecimientos: 0 }, 'dato viejo: página sin indexar');
  assert.equal(plan.productos.get('abono')!.generar, false, 'solo pendiente: sin página');
  assert.equal(plan.productos.get('alimento-animales')!.generar, false, 'sin información: sin página');
  assert.equal(plan.mayoristas.indexar, true);
  const vacio = planPublicacion(produccion, HOY);
  assert.ok([...vacio.productos.values()].every(p => !p.generar), 'producción vacía: ninguna página por necesidad');
  assert.equal(vacio.mayoristas.generar, false);
  assert.equal(vacio.hayMercados, false);
});
