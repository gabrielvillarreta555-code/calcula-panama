// Contraste de colores de la identidad (WCAG 2.2 AA: 4.5:1 para texto normal).
import { test } from 'node:test';
import assert from 'node:assert/strict';

function luminancia(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contraste(a: string, b: string): number {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

const pares: [string, string, string][] = [
  ['texto sobre arena', '#1f1a17', '#fbf6ee'],
  ['gris sobre arena', '#5b534c', '#fbf6ee'],
  ['gris sobre blanco', '#5b534c', '#ffffff'],
  ['enlace verde sobre arena', '#1e5b44', '#fbf6ee'],
  ['blanco sobre verde (encabezado)', '#ffffff', '#1e5b44'],
  ['blanco sobre verde hondo (portada)', '#ffffff', '#133d2d'],
  ['blanco sobre barro (botón)', '#ffffff', '#a8431c'],
  ['blanco sobre verde WhatsApp', '#ffffff', '#136c3a'],
  ['aviso', '#5c4300', '#fff3c4'],
  ['etiqueta', '#133d2d', '#f3ead9'],
  ['botón deshabilitado', '#4d453f', '#e7dfd2'],
  ['pie', '#eee6da', '#1f1a17']
];

for (const [nombre, fg, bg] of pares) {
  test(`contraste AA: ${nombre}`, () => {
    const c = contraste(fg, bg);
    assert.ok(c >= 4.5, `${nombre}: ${c.toFixed(2)}:1`);
  });
}
