// Pruebas de la auditoría de fichas y del registro público de solicitudes (orden del 24 dic 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { auditarFichas, resumenAuditoria, nombreNormal, distanciaM } from '../src/lib/auditoria.mjs';
import { validarRegistro, siguienteId, resumenRegistro } from '../src/lib/registro-solicitudes.mjs';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const mapeo = leer('comercio/mapeo-osm.json');
const reglas = new Map<string, any>(mapeo.map((r: any) => [r.etiqueta, r]));
const { sectores } = leer('sectores.json');
const base = { etiqueta: 'shop=hardware', categoria: 'ferreterias-y-construccion', ubicacion: { lat: 8.5175, lng: -80.3567 }, actualizado: '2026-12-22' };

test('nombres iguales sin tildes ni signos', () => {
  assert.equal(nombreNormal('Melo y Cía.'), nombreNormal('Melo y Cia'));
  assert.equal(nombreNormal('Sherwin-Williams'), nombreNormal('Sherwin Williams'));
});

test('distancia en metros', () => {
  const d = distanciaM({ lat: 8.5, lng: -80.35 }, { lat: 8.501, lng: -80.35 });
  assert.ok(d > 100 && d < 120);
});

test('duplicado cercano: se indexa la ficha con más datos', () => {
  const fichas = [
    { ...base, id: 'osm-node-1', nombre: 'Ferretería Sol' },
    { ...base, id: 'osm-node-2', nombre: 'Ferreteria Sol', horario: 'Mo-Sa 08:00-17:00', ubicacion: { lat: 8.5176, lng: -80.3567 } }
  ];
  const a = auditarFichas(fichas, reglas, sectores);
  assert.equal(a.get('osm-node-2')!.indexar, true);
  assert.equal(a.get('osm-node-1')!.indexar, false);
  assert.equal(a.get('osm-node-1')!.duplicadoDe, 'osm-node-2');
});

test('mismo nombre lejos: solo aviso, las dos se indexan', () => {
  const fichas = [
    { ...base, id: 'osm-node-1', nombre: 'Farma Value', etiqueta: 'amenity=pharmacy', categoria: 'farmacias' },
    { ...base, id: 'osm-node-2', nombre: 'Farma Value', etiqueta: 'amenity=pharmacy', categoria: 'farmacias', ubicacion: { lat: 8.53, lng: -80.36 } }
  ];
  const a = auditarFichas(fichas, reglas, sectores);
  assert.ok([...a.values()].every(r => r.indexar && r.problemas.some(p => p.tipo === 'mismo-nombre-lejos')));
});

test('posible cerrado y nombre poco claro no se indexan', () => {
  const a = auditarFichas([
    { ...base, id: 'osm-node-1', nombre: 'Ferretería El Sol (cerrada)' },
    { ...base, id: 'osm-node-2', nombre: 'XyZ', ubicacion: { lat: 8.55, lng: -80.3 } }
  ], reglas, sectores);
  assert.equal(a.get('osm-node-1')!.indexar, false);
  assert.equal(a.get('osm-node-2')!.indexar, false);
});

test('contenido insuficiente solo en tipos que no responden a una necesidad', () => {
  const a = auditarFichas([
    { ...base, id: 'osm-node-1', nombre: 'Moda Linda', etiqueta: 'shop=clothes', categoria: 'ropa-y-calzado' },
    { ...base, id: 'osm-node-2', nombre: 'Farmacia Central', etiqueta: 'amenity=pharmacy', categoria: 'farmacias', ubicacion: { lat: 8.55, lng: -80.3 } }
  ], reglas, sectores);
  assert.equal(a.get('osm-node-1')!.indexar, false);
  assert.equal(a.get('osm-node-2')!.indexar, true);
});

test('auditoría de producción: cifras del informe del 24 dic', () => {
  const pub = leer('comercio/produccion/publico.json');
  const ret = new Set(pub.retiradas ?? []);
  const fichas = pub.fichas.filter((f: any) => !f.reemplazadaPor && !ret.has(f.id));
  const r = resumenAuditoria(auditarFichas(fichas, reglas, sectores));
  assert.equal(r.total, fichas.length);
  assert.ok(r.indexables > r.sinIndexar, 'la mayoría de las fichas aporta algo');
});

const ctx = { fichas: new Set(['osm-node-1', 'osm-node-2']), retiradas: new Set(['osm-node-2']), hoy: '2026-12-24' };

test('registro vacío es válido y el primer id es SOL-2026-001', () => {
  assert.deepEqual(validarRegistro({ solicitudes: [] }, ctx), []);
  assert.equal(siguienteId({ solicitudes: [] }, 2026), 'SOL-2026-001');
});

test('registro válido con un retiro aplicado y una corrección abierta', () => {
  const reg = { solicitudes: [
    { id: 'SOL-2026-001', recibida: '2026-12-24', ficha: 'osm-node-2', tipo: 'retiro', medio: 'correo', estado: 'aplicada', resuelta: '2026-12-24' },
    { id: 'SOL-2026-002', recibida: '2026-12-24', ficha: 'osm-node-1', tipo: 'correccion', medio: 'whatsapp', estado: 'en-revision', nota: 'Cambió de horario' }
  ] };
  assert.deepEqual(validarRegistro(reg, ctx), []);
  assert.equal(siguienteId(reg, 2026), 'SOL-2026-003');
  assert.equal(resumenRegistro(reg).abiertas, 1);
});

test('registro: rechaza datos personales, campos extra y retiros sin aplicar en datos', () => {
  const malo = { solicitudes: [
    { id: 'SOL-2026-001', recibida: '2026-12-24', ficha: 'osm-node-1', tipo: 'retiro', medio: 'correo', estado: 'aplicada', resuelta: '2026-12-24' },
    { id: 'SOL-2026-002', recibida: '2026-12-24', ficha: 'osm-node-1', tipo: 'correccion', medio: 'correo', estado: 'recibida', nota: 'escribir a juan@correo.com' },
    { id: 'SOL-2026-003', recibida: '2026-12-24', ficha: 'osm-node-1', tipo: 'correccion', medio: 'correo', estado: 'recibida', nota: 'llamar al 6123-4567' },
    { id: 'SOL-2026-004', recibida: '2026-12-24', ficha: 'osm-node-1', tipo: 'reclamo', medio: 'correo', estado: 'recibida', nombre: 'Juan' },
    { id: 'SOL-2026-005', recibida: '2026-12-25', ficha: 'osm-node-9', tipo: 'otro', medio: 'paloma', estado: 'rara' }
  ] };
  const e = validarRegistro(malo, ctx).join('\n');
  assert.match(e, /SOL-2026-001: retiro aplicado/);
  assert.match(e, /SOL-2026-002: la nota parece tener un correo/);
  assert.match(e, /SOL-2026-003: la nota parece tener un correo o un teléfono/);
  assert.match(e, /SOL-2026-004: campo no permitido «nombre»/);
  assert.match(e, /SOL-2026-005: la fecha «recibida» está en el futuro/);
  assert.match(e, /no existe/);
  assert.match(e, /tipo desconocido/);
});

test('el registro público de producción es válido', () => {
  const pub = leer('comercio/produccion/publico.json');
  const est = leer('comercio/produccion/establecimientos.json');
  const reg = leer('solicitudes.json');
  const errores = validarRegistro(reg, { fichas: new Set([...pub.fichas.map((f: any) => f.id), ...est.map((e: any) => e.id)]), retiradas: new Set(pub.retiradas ?? []), hoy: '2099-12-31' });
  assert.deepEqual(errores, []);
});
