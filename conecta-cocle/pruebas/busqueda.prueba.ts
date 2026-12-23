import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizar, puntuar, buscar, type EntradaIndice } from '../src/lib/busqueda.ts';

const indice: EntradaIndice[] = [
  { slug: 'a', nombre: 'Panadería La Espiga', categoria: 'panaderias-y-comida', categoriaNombre: 'Panaderías y comida', sector: 'penonome-cabecera', sectorNombre: 'Penonomé (cabecera)', productos: ['pan de molde', 'café'] },
  { slug: 'b', nombre: 'Ferretería El Tornillo', categoria: 'ferreterias-y-construccion', categoriaNombre: 'Ferreterías y construcción', sector: 'canaveral', sectorNombre: 'Cañaveral', productos: ['cemento', 'pintura'] },
  { slug: 'c', nombre: 'Celulares Al Día', categoria: 'celulares-y-tecnologia', categoriaNombre: 'Celulares y tecnología', sector: 'penonome-cabecera', sectorNombre: 'Penonomé (cabecera)', productos: ['cambio de pantalla', 'cargadores'] }
];

test('normalizar quita tildes, eñes y signos', () => {
  assert.equal(normalizar('  Cañaveral, PENONOMÉ!  '), 'canaveral penonome');
  assert.equal(normalizar('Güera'), 'guera');
});

test('busca por nombre sin importar tildes ni mayúsculas', () => {
  assert.deepEqual(buscar(indice, { q: 'FERRETERIA' }).map(e => e.slug), ['b']);
  assert.deepEqual(buscar(indice, { q: 'panaderia' }).map(e => e.slug), ['a']);
});

test('busca por producto', () => {
  assert.deepEqual(buscar(indice, { q: 'cemento' }).map(e => e.slug), ['b']);
  assert.deepEqual(buscar(indice, { q: 'pantalla' }).map(e => e.slug), ['c']);
});

test('busca por categoría y por sector escritos en el cuadro', () => {
  assert.deepEqual(buscar(indice, { q: 'construccion' }).map(e => e.slug), ['b']);
  assert.deepEqual(buscar(indice, { q: 'canaveral' }).map(e => e.slug), ['b']);
});

test('todas las palabras deben coincidir', () => {
  assert.deepEqual(buscar(indice, { q: 'pan cemento' }), []);
  assert.deepEqual(buscar(indice, { q: 'pintura canaveral' }).map(e => e.slug), ['b']);
});

test('filtros de categoría y sector', () => {
  assert.deepEqual(buscar(indice, { sector: 'penonome-cabecera' }).map(e => e.slug), ['c', 'a']);
  assert.deepEqual(buscar(indice, { categoria: 'panaderias-y-comida', sector: 'canaveral' }), []);
  assert.deepEqual(buscar(indice, { q: 'pan', sector: 'penonome-cabecera' }).map(e => e.slug), ['a', 'c']);
});

test('el nombre pesa más que el producto', () => {
  assert.ok(puntuar(indice[0]!, 'pan') > puntuar(indice[2]!, 'pan'));
});

test('sin consulta devuelve todo ordenado por nombre', () => {
  assert.deepEqual(buscar(indice, {}).map(e => e.slug), ['c', 'b', 'a']);
});
