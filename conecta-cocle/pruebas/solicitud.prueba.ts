// Formulario «Sube tu negocio»: arma una solicitud con solo los datos autorizados, el mensaje se puede
// pegar en el script de alta, y nada se da de alta sin confirmar. Datos inventados solo para la prueba.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { armarSolicitud, mensajeSolicitud, leerSolicitud, numeroPanama, MARCA } from '../src/lib/solicitud.mjs';
import { convertirAlta } from '../src/lib/alta.mjs';
import { validarNegocios } from '../src/lib/validacion.mjs';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const catalogo = leer('comercio/catalogo.json');
const categorias = leer('categorias.json');
const { sectores } = leer('sectores.json');
const o = { catalogo, categorias, sectores, hoy: '2026-12-22', codigo: 'SOL-20261222-AB12' };

const base = {
  negocio: '  Ferretería La Prueba ', categoria: 'ferreterias-y-construccion', sector: 'penonome-cabecera',
  referencia: 'frente al parque', dias: 'Lunes a sábado', horas: '7:00 a. m. a 5:00 p. m.', pagos: ['Efectivo', 'Yappy', 'Bitcoin'],
  whatsapp: '6123-4567', telefono: '997-1234', ubicacion: { lat: 8.518712345, lng: -80.357312345 },
  autoriza: { whatsapp: true, telefono: false, ubicacion: true }, quien: 'Ana Prueba', acepto: true,
  vende: [{ producto: 'cemento', precio: '9,50', detalle: 'saco de 42.5 kg', venta: 'ambos' }, { producto: 'varilla', precio: '' }, { producto: 'no-existe' }]
};

test('números de Panamá', () => {
  assert.equal(numeroPanama('6123-4567'), '50761234567');
  assert.equal(numeroPanama('+507 6123 4567'), '50761234567');
  assert.equal(numeroPanama(''), '');
});

test('arma la hoja de alta solo con los datos autorizados', () => {
  const { errores, alta } = armarSolicitud(base, o);
  assert.deepEqual(errores, []);
  assert.equal(alta.negocio, 'Ferretería La Prueba');
  assert.equal(alta.whatsapp, '50761234567');
  assert.equal(alta.telefono, undefined, 'el teléfono no autorizado no viaja');
  assert.deepEqual(alta.ubicacion, { lat: 8.51871, lng: -80.35731 });
  assert.deepEqual(alta.autorizacion.campos, ['whatsapp', 'ubicacion']);
  assert.deepEqual(alta.pagos, ['Efectivo', 'Yappy']);
  assert.deepEqual(alta.vende.map((v: any) => [v.producto, v.precio]), [['Cemento', 9.5], ['Varilla de acero', undefined]]);
  assert.equal(alta.solicitud.autoriza, 'Ana Prueba');
});

test('sin autorización, sin productos o con datos que faltan no se arma', () => {
  assert.ok(armarSolicitud({ ...base, acepto: false }, o).errores.some(e => /dueño o encargado/.test(e)));
  assert.ok(armarSolicitud({ ...base, quien: '' }, o).errores.some(e => /tu nombre/.test(e)));
  assert.ok(armarSolicitud({ ...base, vende: [] }, o).errores.some(e => /al menos una/.test(e)));
  assert.ok(armarSolicitud({ ...base, whatsapp: '', autoriza: { whatsapp: true } }, o).errores.some(e => /no lo escribiste/.test(e)));
  assert.ok(armarSolicitud({ ...base, whatsapp: '2123-4567' }, o).errores.some(e => /empieza en 6/.test(e)));
  assert.ok(armarSolicitud({ ...base, ubicacion: undefined }, o).errores.some(e => /ubicación/.test(e)));
  assert.ok(armarSolicitud({ ...base, categoria: 'x', sector: 'y' }, o).errores.length >= 2);
});

test('el mensaje es legible, no lleva lo no autorizado y se vuelve a leer igual', () => {
  const { alta } = armarSolicitud(base, o);
  const m = mensajeSolicitud(alta, o);
  assert.match(m, /Negocio: Ferretería La Prueba/);
  assert.match(m, /Cemento \(\$9\.50, saco de 42\.5 kg\)/);
  assert.match(m, /Autorizo publicar: WhatsApp, ubicación en el mapa\./);
  assert.ok(!m.includes('9971234'), 'el teléfono no autorizado no aparece');
  assert.ok(m.includes(MARCA));
  assert.deepEqual(leerSolicitud('reenviado:\n' + m + '\n'), alta);
  assert.equal(leerSolicitud('hola'), null);
});

test('confirmada por Gabriel, la solicitud pasa las reglas de producción y no publica quién autorizó', () => {
  const { alta } = armarSolicitud(base, o);
  const conf = { ...alta, autorizacion: { ...alta.autorizacion, referencia: 'AUT-2026-001' }, confirmacion: { fecha: '2026-12-22', medio: 'Llamada al dueño' } };
  const r = convertirAlta(conf, { catalogo, idsExistentes: [], slugsExistentes: [] });
  assert.deepEqual(r.errores, []);
  assert.deepEqual(validarNegocios([r.negocio], { modo: 'produccion', categorias, sectores, hoy: '2026-12-22' }), []);
  assert.ok(!JSON.stringify(r.negocio).includes('Ana Prueba'));
  // Sin confirmar no hay alta: falta la confirmación y la referencia sigue sin asignar.
  assert.ok(convertirAlta(alta, { catalogo, idsExistentes: [], slugsExistentes: [] }).errores.some(e => /confirmacion/.test(e)));
});
