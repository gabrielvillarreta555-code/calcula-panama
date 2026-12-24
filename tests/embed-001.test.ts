import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { EMBEDDABLE_TOOLS, embedPath, embedSnippet } from '../src/data/embeddable';
import { expansionTools } from '../src/data/expansion-tools';
import { AD_POLICY } from '../src/data/ad-policy';

// BLS-CP-EMBED-001: calculadoras insertables.
describe('calculadoras insertables', () => {
  const headers = readFileSync('app/public/_headers', 'utf8');
  const page = readFileSync('app/pages/insertar/[tool].astro', 'utf8');
  it('solo /insertar/* admite ser mostrada en otras webs, y solo por HTTPS; el resto de la app no', () => {
    expect(headers).toContain("/insertar/*\n  Content-Security-Policy: frame-ancestors https:\n");
    for (const route of ['/', '/quincena/*', '/ensayo/*']) expect(headers).toContain(`${route}\n  Content-Security-Policy: frame-ancestors 'none'`);
    expect(headers).toContain('/importar/*\n  Content-Security-Policy: frame-ancestors https://calculapanama.com');
  });
  it('empieza con ITBMS, y cada insertable existe y no pide datos personales (está en la primera etapa)', () => {
    expect(EMBEDDABLE_TOOLS.map(t => t.id)).toEqual(['itbms']);
    for (const embed of EMBEDDABLE_TOOLS) {
      const tool = expansionTools.find(t => t.id === embed.id);
      expect(tool, embed.id).toBeDefined();
      expect(AD_POLICY[tool!.path]?.tier, tool!.path).toBe('stage1');
      expect(embed.height).toBeGreaterThanOrEqual(400);
    }
  });
  it('usa la plantilla de la app (CSP estricta, noindex, sin terceros) y la misma lógica que el sitio', () => {
    expect(page).toContain("import AppLayout from '../../layouts/AppLayout.astro'");
    expect(page).toContain("import '../../../src/scripts/expansion-tools'");
  });
  it('lleva atribución visible solo con la marca y no intercambia mensajes ni guarda datos', () => {
    expect(page).toMatch(/Calculadora de <a href=\{`\$\{MAIN_ORIGIN\}\$\{tool.path\}`\} target="_blank" rel="noopener">Calcula Panamá<\/a>/);
    expect(page).not.toMatch(/postMessage\(|localStorage\.|sessionStorage\.|fetch\(/);
  });
  it('el código para otras webs aísla el marco y enlaza con la marca, sin palabras clave', () => {
    const s = embedSnippet('https://app.calculapanama.com', 'https://calculapanama.com', EMBEDDABLE_TOOLS[0]!, '/impuestos/itbms/', 'Calculadora de ITBMS en Panamá');
    expect(s).toContain(`src="https://app.calculapanama.com${embedPath('itbms')}"`);
    expect(s).toContain('sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"');
    expect(s).toContain('<a href="https://calculapanama.com/impuestos/itbms/">Calcula Panamá</a>');
    expect(s).not.toMatch(/rel="(?:dofollow|sponsored)"|keyword/i);
  });
  it('no se enlaza desde el sitio principal hasta que el CEO lo autorice', () => {
    expect(AD_POLICY['/insertar/itbms/']).toBeUndefined();
  });
});
