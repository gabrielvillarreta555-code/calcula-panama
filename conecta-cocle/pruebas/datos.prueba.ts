import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validarNegocios } from '../src/lib/validacion.mjs';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const categorias = leer('categorias.json');
const { sectores } = leer('sectores.json');
const prueba = leer('negocios-prueba.json');
const opc = (modo: 'produccion' | 'prueba') => ({ modo, categorias, sectores, hoy: '2026-12-19' });

const real = {
  id: 'cc-2026-001', slug: 'fonda-real', nombre: 'Fonda Real', categoria: 'restaurantes-y-fondas', sector: 'penonome-cabecera',
  productos: ['sancocho'], actualizado: '2026-12-10', contacto: { whatsapp: '50761234567' },
  autorizacion: { referencia: 'AUT-2026-001', fecha: '2026-12-10', campos: ['whatsapp'] }
};

test('los datos de producción y de prueba del repositorio son válidos', () => {
  assert.deepEqual(validarNegocios(leer('negocios.json'), opc('produccion')), []);
  assert.deepEqual(validarNegocios(prueba, opc('prueba')), []);
});

test('ajuste 5: un negocio de prueba nunca pasa en producción', () => {
  const errores = validarNegocios(prueba, opc('produccion'));
  assert.ok(errores.some(e => e.includes('no puede salir en producción')));
  assert.ok(errores.some(e => e.includes('WhatsApp inválido')));
});

test('ajuste 3: sin autorización no se publica', () => {
  const { autorizacion, ...sinAut } = real;
  assert.ok(validarNegocios([sinAut], opc('produccion')).some(e => e.includes('falta la autorización')));
  const sinCampo = { ...real, autorizacion: { ...real.autorizacion, campos: [] } };
  assert.ok(validarNegocios([sinCampo], opc('produccion')).some(e => e.includes('WhatsApp sin autorización')));
  const conUbic = { ...real, ubicacion: { lat: 8.5, lng: -80.35 } };
  assert.ok(validarNegocios([conUbic], opc('produccion')).some(e => e.includes('ubicación sin autorización')));
  assert.deepEqual(validarNegocios([real], opc('produccion')), []);
});

test('restricciones: no se aceptan reseñas, calificaciones ni campos extra', () => {
  const errores = validarNegocios([{ ...real, calificacion: 5, resenas: [], dueno: 'Juan' }], opc('produccion'));
  assert.equal(errores.filter(e => e.includes('campo no permitido')).length, 3);
});

test('los números de prueba no pueden ser números reales', () => {
  const p = { ...prueba[0], contacto: { whatsapp: '50761234567' } };
  assert.ok(validarNegocios([p], opc('prueba')).some(e => e.includes('número inexistente')));
});

test('sector debe ser un corregimiento de Penonomé y la fecha no puede ser futura', () => {
  const errores = validarNegocios([{ ...real, sector: 'aguadulce', actualizado: '2027-01-01' }], opc('produccion'));
  assert.ok(errores.some(e => e.includes('sector desconocido')));
  assert.ok(errores.some(e => e.includes('futuro')));
});

test('slugs e ids únicos y enlaces de mapa solo de Google Maps', () => {
  const otro = { ...real, ubicacion: { mapsUrl: 'https://ejemplo.com/mapa' }, autorizacion: { ...real.autorizacion, campos: ['whatsapp', 'ubicacion'] } };
  const errores = validarNegocios([real, otro], opc('produccion'));
  assert.ok(errores.some(e => e.includes('id repetido')));
  assert.ok(errores.some(e => e.includes('slug repetido')));
  assert.ok(errores.some(e => e.includes('Google Maps')));
});

test('la muestra de prueba incluye una ficha vieja para probar el aviso', () => {
  assert.ok(prueba.some((n: { actualizado: string }) => n.actualizado < '2026-06-19'));
});
