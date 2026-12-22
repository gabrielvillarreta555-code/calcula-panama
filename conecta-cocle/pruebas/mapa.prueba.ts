// Mapa por botones: cada botón deja solo sus lugares y los iconos son propios.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BOTONES, ICONOS, coincide, botonDe, puntosPublicos, contarBotones } from '../src/lib/mapa.mjs';

const leer = (f: string) => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const mapeo = leer('comercio/mapeo-osm.json');
const reglas = new Map<string, any>(mapeo.map((r: any) => [r.etiqueta, r]));
const publico = leer('comercio/produccion/publico.json');
const categorias = leer('categorias.json').map((c: any) => c.slug);

test('cada botón tiene icono propio y categorías que existen', () => {
  for (const b of BOTONES) {
    assert.ok((ICONOS as any)[b.id], `icono de ${b.id}`);
    for (const c of b.categorias ?? []) assert.ok(categorias.includes(c), `${b.id}: categoría ${c}`);
  }
});

test('con los lugares reales: maíz, ferreterías y veterinarias', () => {
  const visibles = publico.fichas.filter((f: any) => !f.reemplazadaPor);
  const puntos = puntosPublicos(visibles, reglas);
  assert.equal(puntos.length, visibles.length);
  const cuenta = Object.fromEntries(contarBotones(puntos).map((b: any) => [b.id, b.cuantos]));
  assert.equal(cuenta.ferreteria, 39);
  assert.ok(cuenta.maiz >= 9);
  assert.equal(cuenta.veterinaria, 2);
  const maiz = BOTONES.find(b => b.id === 'maiz');
  assert.ok(puntos.filter(p => coincide(p, maiz)).some(p => /agro/i.test(p.nombre)));
  assert.equal(botonDe({ categoria: 'farmacias', productos: [] })?.id, 'farmacia');
  assert.ok(puntos.every(p => !('telefono' in p) && !('contacto' in p)));
});
