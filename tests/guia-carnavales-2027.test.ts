import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../src/data/site';
import { easter } from '../src/lib/overtime';

// Pedido del CEO (24-12-2026): guía de carnavales con fuentes, sin precios inventados.
describe('guía carnavales 2027', () => {
  const page = readFileSync('src/pages/guias/carnavales-2027-panama.astro', 'utf8');
  it('está registrada en GUIDES con un título corto', () => {
    const g = GUIDES.find(x => x.path === '/guias/carnavales-2027-panama/');
    expect(g).toBeTruthy();
    expect(g!.title.length).toBeLessThanOrEqual(90);
  });
  it('las fechas salen de la Pascua: del sábado 6 al martes 9 de febrero de 2027', () => {
    expect(easter(2027)).toBe('2027-03-28');
    expect(page).toContain('shift(easterSunday, -50)');
    expect(page).toContain('shift(easterSunday, -47)');
  });
  it('muestra la fecha de verificación, fuentes con su tipo y lo pendiente', () => {
    expect(page).toContain('Verificado el ${checkedOn}');
    expect(page).toContain('<OfficialSources');
    expect(page).toContain("kind: 'secundaria'");
    expect(page).toContain('const pending');
  });
  it('no publica precios de hospedaje ni de comida', () => {
    expect(page).not.toMatch(/hotel[^.]*B\/\.\d|hospedaje[^.]*\$\d/i);
    expect(page).toContain('no publica precios de hospedaje, comida ni entradas');
  });
  it('queda sin publicidad y AdSense sigue pausado', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false);
    expect(policy.pages['/guias/carnavales-2027-panama/'].tier).toBe('never');
  });
});
