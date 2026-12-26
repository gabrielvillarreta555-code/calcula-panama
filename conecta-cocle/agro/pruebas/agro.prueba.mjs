// Pruebas de las reglas de Conecta Agro. Ejecutar: node --test agro/pruebas/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  caducidad, estado, visibles, confirmar, interpretar, buscar, coincidencias,
  mensajeContacto, mensajeRegistro, validar, sumarDias, textoCaducidad, CATALOGO
} from '../lib/agro.mjs';

const datos = JSON.parse(readFileSync(new URL('../datos/ficticios.json', import.meta.url), 'utf8'));
const hoy = datos.hoy;
const oferta = id => datos.ofertas.find(o => o.id === id);

test('los datos ficticios cumplen todas las reglas', () => {
  assert.deepEqual(validar(datos, { hoy, modo: 'prueba' }), []);
});

test('todo lo del prototipo está marcado como ficticio y con teléfonos que no existen', () => {
  for (const x of [...datos.productores, ...datos.ofertas, ...datos.solicitudes]) assert.equal(x.ficticio, true, x.id);
  for (const p of datos.productores) assert.match(p.contacto.whatsapp, /^5070000\d{4}$/);
  assert.match(datos.aviso, /FICTICIOS/);
});

test('un teléfono real sin autorización registrada se rechaza en modo producción', () => {
  const real = { productores: [{ id: 'x', distrito: 'Penonomé', productos: [], contacto: { whatsapp: '50761234567' } }] };
  assert.ok(validar(real, { hoy, modo: 'produccion' }).some(e => /autorización/.test(e)));
  real.productores[0].contacto.autorizacion = 'AUT-20261224-001';
  assert.deepEqual(validar(real, { hoy, modo: 'produccion' }), []);
});

test('la ubicación exacta de una finca nunca entra a los datos públicos', () => {
  const d = structuredClone(datos);
  d.productores[0].ubicacionPrivada = { lat: 8.6, lon: -80.3 };
  assert.ok(validar(d, { hoy }).some(e => /ubicación exacta/.test(e)));
});

test('la leche caduca en 2 días aunque el productor ponga una fecha más lejana', () => {
  const pub = { producto: 'leche', actualizado: '2026-12-24', hasta: '2027-01-15' };
  assert.equal(caducidad(pub), '2026-12-26');
  assert.equal(estado(pub, '2026-12-26'), 'activa');
  assert.equal(estado(pub, '2026-12-27'), 'caducada');
});

test('si el productor da una fecha más corta, manda esa', () => {
  assert.equal(caducidad({ producto: 'name', actualizado: '2026-12-20', hasta: '2026-12-22' }), '2026-12-22');
});

test('confirmar («SIGUE») renueva la publicación desde hoy', () => {
  const vieja = oferta('OF-014');
  assert.equal(estado(vieja, hoy), 'caducada');
  assert.equal(estado(confirmar(vieja, hoy), hoy), 'activa');
});

test('lo vendido, lo caducado y lo pausado no se muestran; lo que empieza pronto sí, marcado', () => {
  const ids = visibles(datos.ofertas, hoy).map(o => o.id);
  assert.ok(!ids.includes('OF-013'), 'vendida');
  assert.ok(!ids.includes('OF-014'), 'caducada');
  assert.ok(ids.includes('OF-007'));
  assert.equal(estado(oferta('OF-007'), hoy), 'proxima');
});

test('cada producto tiene días de caducidad y unidades', () => {
  for (const p of CATALOGO) {
    assert.ok(p.dias >= 1 && p.dias <= 30, p.id);
    assert.ok(p.unidades.length, p.id);
  }
});

test('«maíz nuevo» no se confunde con maíz seco', () => {
  assert.deepEqual(interpretar('busco maíz nuevo en Toabré').productos, ['maiz-nuevo']);
  assert.deepEqual(interpretar('vendo maiz seco').productos, ['maiz-seco']);
  assert.deepEqual(interpretar('necesito mazorcas').productos, ['maiz-nuevo']);
});

test('entiende si la persona compra o vende, y el distrito', () => {
  const a = interpretar('¿Dónde consigo huevos de patio en Antón?');
  assert.equal(a.intencion, 'comprar');
  assert.equal(a.distrito, 'Antón');
  assert.deepEqual(a.productos, ['huevos']);
  assert.equal(interpretar('tengo ñame para vender').intencion, 'vender');
});

test('quien compra ve ofertas; quien vende ve solicitudes', () => {
  const compra = buscar(datos, 'busco yuca', { hoy });
  assert.deepEqual(compra.ofertas.map(o => o.id), ['OF-002']);
  assert.equal(compra.solicitudes.length, 0);
  const vende = buscar(datos, 'tengo yuca', { hoy });
  assert.deepEqual(vende.solicitudes.map(s => s.id), ['SO-001']);
});

test('flete y transporte encuentran a los transportistas', () => {
  const r = buscar(datos, 'necesito un flete', { hoy });
  assert.deepEqual(r.ofertas.map(o => o.id).sort(), ['OF-010', 'OF-011']);
});

test('las coincidencias juntan oferta y solicitud del mismo producto y unidad', () => {
  const c = coincidencias(datos.ofertas, datos.solicitudes, hoy);
  const maiz = c.find(x => x.oferta === 'OF-001');
  assert.deepEqual(maiz.solicitudes, ['SO-003']);
  assert.ok(c.find(x => x.oferta === 'OF-003').solicitudes.includes('SO-002'));
});

test('el mensaje de WhatsApp lleva producto, lugar y referencia', () => {
  const m = mensajeContacto(oferta('OF-001'), 'oferta');
  assert.match(m, /maíz nuevo/);
  assert.match(m, /Toabré, Penonomé/);
  assert.match(m, /Ref\. OF-001/);
});

test('el registro asistido pide lo mínimo y exige AUTORIZO', () => {
  const r = mensajeRegistro({ rol: 'vendo', producto: 'otoe', cantidad: 5, unidad: 'quintal', distrito: 'La Pintada', corregimiento: 'El Harino', entrega: ['finca'] });
  assert.deepEqual(r.errores, []);
  assert.match(r.texto, /^CONECTA-AGRO-1/);
  assert.match(r.texto, /AUTORIZO/);
  assert.match(r.texto, /Precio: a conversar/);
  const malo = mensajeRegistro({ rol: 'vendo', producto: 'leche', cantidad: 5, unidad: 'quintal', distrito: 'Penonomé' });
  assert.ok(malo.errores.some(e => /botella/.test(e)));
});

test('el texto de caducidad se entiende', () => {
  assert.equal(textoCaducidad({ producto: 'huevos', actualizado: hoy }, hoy), 'Actualizado hoy · vence en 7 días');
  assert.equal(textoCaducidad({ producto: 'leche', actualizado: sumarDias(hoy, -1) }, hoy), 'Actualizado ayer · vence mañana');
});

test('las cantidades se escriben en plural correcto', async () => {
  const { cantidadTexto } = await import('../lib/agro.mjs');
  assert.equal(cantidadTexto(2, 'quintal'), '2 quintales');
  assert.equal(cantidadTexto(1, 'quintal'), '1 quintal');
  assert.equal(cantidadTexto(40, 'botella'), '40 botellas');
  assert.match(mensajeContacto(datos.ofertas.find(o => o.id === 'OF-002'), 'oferta'), /20 quintales/);
});
