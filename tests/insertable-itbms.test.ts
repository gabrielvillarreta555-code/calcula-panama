import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

// Prototipo de calculadora insertable (BLS-CP-GROWTH-002).
describe('calculadora insertable de ITBMS', () => {
  const headers = readFileSync('app/public/_headers', 'utf8');
  const page = readFileSync('app/pages/insertar/itbms/index.astro', 'utf8');
  it('solo /insertar/* admite ser mostrada en otras webs, y solo por HTTPS', () => {
    expect(headers).toContain("/insertar/*\n  Content-Security-Policy: frame-ancestors https:\n");
    for (const route of ['/', '/quincena/*', '/ensayo/*']) expect(headers).toContain(`${route}\n  Content-Security-Policy: frame-ancestors 'none'`);
    expect(headers).toContain('/importar/*\n  Content-Security-Policy: frame-ancestors https://calculapanama.com');
  });
  it('usa la plantilla de la app (CSP estricta, noindex, sin terceros) y la misma lógica que la calculadora del sitio', () => {
    expect(page).toContain("import AppLayout from '../../../layouts/AppLayout.astro'");
    expect(page).toContain("import '../../../../src/scripts/expansion-tools'");
    expect(page).toContain("item.id === 'itbms'");
  });
  it('lleva atribución visible a Calcula Panamá y no intercambia mensajes ni guarda datos', () => {
    expect(page).toMatch(/Calculadora de <a href=\{`\$\{MAIN_ORIGIN\}\$\{tool.path\}`\} target="_blank" rel="noopener">Calcula Panamá<\/a>/);
    expect(page).not.toMatch(/postMessage\(|localStorage\.|sessionStorage\.|fetch\(/);
  });
  it('no se enlaza desde el sitio principal hasta que Dark lo evalúe', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.pages['/insertar/itbms/']).toBeUndefined();
  });
});
