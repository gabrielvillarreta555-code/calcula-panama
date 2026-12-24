import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../src/data/site';

// BLS-CP-GROWTH-005: guía del aviso de operación con la ley oficial, fecha de verificación y pendientes.
describe('guía aviso de operación', () => {
  const page = readFileSync('src/pages/guias/aviso-de-operacion-panama.astro', 'utf8');
  it('está registrada en GUIDES con un título corto', () => {
    const g = GUIDES.find(x => x.path === '/guias/aviso-de-operacion-panama/');
    expect(g).toBeTruthy();
    expect(g!.title.length).toBeLessThanOrEqual(90);
  });
  it('cita la Ley 5 de 2007 en la Gaceta Oficial y usa el tope vigente de B/.60,000', () => {
    expect(page).toContain('https://www.gacetaoficial.gob.pa/pdfTemp/25709/2494.pdf');
    expect(page).toContain('B/.60,000');
    expect(page).not.toContain('B/.40,000');
    expect(page).toContain("Verificado el ${checkedOn}");
  });
  it('queda sin publicidad hasta la decisión del CEO', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false);
    expect(policy.pages['/guias/aviso-de-operacion-panama/'].tier).toBe('never');
  });
});
