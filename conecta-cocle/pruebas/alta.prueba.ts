// Alta de los primeros negocios reales: la hoja de alta se convierte en ficha, fuente y ofertas que pasan
// las reglas de producción, y nada sale sin autorización escrita. Datos inventados solo para la prueba.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { convertirAlta, siguienteId, productoDelCatalogo } from '../src/lib/alta.mjs';
import { validarNegocios } from '../src/lib/validacion.mjs';
import { validarComercio } from '../src/lib/comercio.mjs';
import { responder, normalizar, raiz, type Indice } from '../src/lib/motor.ts';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const catalogo = leer('comercio/catalogo.json');
const categorias = leer('categorias.json');
const { sectores } = leer('sectores.json');
const rubros = leer('comercio/rubros.json');

const alta = {
  negocio: 'Taller Las Ruedas',
  categoria: 'talleres-y-autos',
  sector: 'penonome-cabecera',
  referencia: 'Al lado de la parada',
  horario: [{ dias: 'Lunes a sábado', horas: '8:00 a. m. a 5:00 p. m.' }],
  ubicacion: { lat: 8.5187, lng: -80.3573 },
  autorizacion: { referencia: 'AUT-2026-001', fecha: '2026-12-23', campos: ['ubicacion'] },
  confirmacion: { fecha: '2026-12-23', medio: 'Visita al negocio' },
  vende: [
    { producto: 'Reparación de bicicletas', unidad: 'servicio', precio: 5, precioNota: 'ajuste de frenos' },
    { producto: 'bici' }
  ]
};
const opciones = { catalogo, idsExistentes: [] as string[], slugsExistentes: [] as string[] };
const validar = (r: any) => {
  const negocios = [r.negocio];
  return [
    ...validarNegocios(negocios, { modo: 'produccion', categorias, sectores, hoy: '2026-12-23' }),
    ...validarComercio({ catalogo, rubros, lugares: [], establecimientos: [], ofertas: r.ofertas, fuentes: [r.fuente], negocios, categorias, sectores }, { modo: 'produccion', hoy: '2026-12-23' })
  ];
};

test('una hoja de alta completa pasa todas las reglas de producción', () => {
  const r = convertirAlta(alta, opciones);
  assert.deepEqual(r.errores, []);
  assert.equal(r.negocio.id, 'cc-2026-001');
  assert.equal(r.negocio.slug, 'taller-las-ruedas');
  assert.deepEqual(r.negocio.productos, ['Reparación de bicicletas']);
  assert.equal(r.ofertas!.length, 2);
  assert.ok(r.ofertas!.every((o: any) => o.evidencia === 'confirmado-propietario' && o.fuentes[0] === r.fuente!.id));
  assert.equal(r.fuente!.tipo, 'propietario');
  assert.deepEqual(validar(r), []);
});

test('sin la casilla firmada no se publica el WhatsApp', () => {
  const r = convertirAlta({ ...alta, whatsapp: '5076-0000000' }, opciones);
  assert.ok(validar(r).some(e => /WhatsApp sin autorización/.test(e)));
});

test('un producto que no está en el catálogo se avisa, no se inventa', () => {
  const r = convertirAlta({ ...alta, vende: [{ producto: 'Helicópteros' }] }, opciones);
  assert.ok(r.errores.some(e => /no está en el catálogo/.test(e)));
});

test('ids y slugs no chocan con lo que ya existe', () => {
  assert.equal(siguienteId(['cc-2026-001', 'cc-2026-007', 'cc-2025-020'], '2026'), 'cc-2026-008');
  const r = convertirAlta(alta, { catalogo, idsExistentes: ['cc-2026-001'], slugsExistentes: ['taller-las-ruedas'] });
  assert.equal(r.negocio.id, 'cc-2026-002');
  assert.equal(r.negocio.slug, 'taller-las-ruedas-2');
});

test('el catálogo se busca por id, nombre o sinónimo', () => {
  assert.equal(productoDelCatalogo('taller-bicicleta', catalogo).id, 'taller-bicicleta');
  assert.equal(productoDelCatalogo('reparacion de bicicletas', catalogo).id, 'taller-bicicleta');
  assert.equal(productoDelCatalogo('Bicis', catalogo).id, 'taller-bicicleta');
});

test('el negocio dado de alta aparece al buscar «¿dónde arreglan bicicletas?»', () => {
  const r = convertirAlta(alta, opciones);
  const rubro = new Map(rubros.map((x: any) => [x.slug, x.nombre]));
  const indice: Indice = {
    productos: catalogo.map((p: any) => ({
      id: p.id, slug: p.slug, nombre: p.nombre, tipo: p.tipo, rubro: p.rubro, rubroNombre: rubro.get(p.rubro),
      terminos: [p.nombre, ...p.sinonimos].map((t: string) => normalizar(t).split(' ').map(raiz).join(' ')), etiquetas: p.etiquetas,
      ofertas: r.ofertas!.filter((o: any) => o.producto === p.id).map((o: any) => ({ id: o.id, est: r.negocio.slug, estNombre: r.negocio.nombre, relacion: 'registrado' as const, sector: r.negocio.sector, sectorNombre: '', donde: '', venta: o.venta, unidad: o.unidad, disponibilidad: o.disponibilidad, comprobado: o.comprobado, evidencia: o.evidencia, fuentes: [] }))
    })),
    establecimientos: [], sectores, publicos: [], precios: []
  };
  const res = responder(indice, '¿dónde arreglan bicicletas?');
  assert.equal(res.productos[0]!.producto.id, 'taller-bicicleta');
  assert.equal(res.productos[0]!.ofertas[0]!.estNombre, 'Taller Las Ruedas');
});
