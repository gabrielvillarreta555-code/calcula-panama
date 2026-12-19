import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mesesEntre, estaDesactualizada, fechaLarga, hoyPanama } from '../src/lib/fechas.ts';
import { enlaceWhatsApp, enlaceMaps, enlaceFormulario, telefonoLegible, enlaceTelefono } from '../src/lib/enlaces.ts';

test('meses completos entre fechas', () => {
  assert.equal(mesesEntre('2026-06-19', '2026-12-19'), 6);
  assert.equal(mesesEntre('2026-06-20', '2026-12-19'), 5);
  assert.equal(mesesEntre('2025-12-31', '2026-01-01'), 0);
});

test('una ficha se marca vieja a los 6 meses exactos', () => {
  assert.equal(estaDesactualizada('2026-06-19', '2026-12-19'), true);
  assert.equal(estaDesactualizada('2026-06-20', '2026-12-19'), false);
  assert.equal(estaDesactualizada('2026-12-10', '2026-12-19'), false);
});

test('fecha larga en español', () => {
  assert.equal(fechaLarga('2026-12-01'), '1 de diciembre de 2026');
});

test('hoy en Panamá usa UTC−5', () => {
  assert.equal(hoyPanama(new Date('2026-12-20T03:00:00Z')), '2026-12-19');
  assert.equal(hoyPanama(new Date('2026-12-20T05:00:00Z')), '2026-12-20');
});

test('WhatsApp lleva el saludo codificado', () => {
  const u = enlaceWhatsApp('50761234567', 'Fonda Ñaña & Co');
  assert.ok(u.startsWith('https://wa.me/50761234567?text='));
  assert.ok(decodeURIComponent(u.split('text=')[1]!).includes('Fonda Ñaña & Co en Conecta Coclé'));
});

test('teléfonos', () => {
  assert.equal(telefonoLegible('50761234567'), '6123-4567');
  assert.equal(telefonoLegible('5079971234'), '997-1234');
  assert.equal(enlaceTelefono('50761234567'), 'tel:+50761234567');
});

test('Google Maps con coordenadas o enlace propio', () => {
  assert.equal(enlaceMaps({ lat: 8.5187, lng: -80.3573 }), 'https://www.google.com/maps/search/?api=1&query=8.5187%2C-80.3573');
  assert.equal(enlaceMaps({ mapsUrl: 'https://maps.app.goo.gl/abc' }), 'https://maps.app.goo.gl/abc');
  assert.equal(enlaceMaps({}), null);
});

test('formulario externo con marcadores', () => {
  assert.equal(enlaceFormulario('', {}), null);
  assert.equal(
    enlaceFormulario('https://docs.google.com/forms/d/e/X/viewform?entry.1={id}&entry.2={nombre}', { id: 'cc-2026-001', nombre: 'Fonda Ñ' }),
    'https://docs.google.com/forms/d/e/X/viewform?entry.1=cc-2026-001&entry.2=Fonda%20%C3%91'
  );
});
