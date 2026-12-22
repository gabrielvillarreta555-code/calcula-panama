import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../src/data/site';

// BLS-CP-EST-001: cada guía de trámites muestra la fecha de verificación, sus fuentes y lo pendiente.
describe('guía admision-up-2027', () => {
  const page = readFileSync('src/pages/guias/admision-universidad-de-panama-2027.astro', 'utf8');
  it('está registrada en GUIDES con un título corto', () => {
    const g = GUIDES.find(x => x.path === '/guias/admision-universidad-de-panama-2027/');
    expect(g).toBeTruthy();
    expect(g!.title.length).toBeLessThanOrEqual(90);
  });
  it('muestra la fecha de verificación y usa la lista de fuentes con su tipo', () => {
    expect(page).toContain("Verificado el ${checkedOn}");
    expect(page).toContain('<OfficialSources');
    expect(page).toMatch(/kind: 'oficial'|kind: 'secundaria'/);
  });
  it('nunca carga publicidad y AdSense sigue pausado', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false);
    expect(policy.pages['/guias/admision-universidad-de-panama-2027/'].tier).toBe('never');
  });
});

describe('guía admisión UP 2027: contenido', () => {
  const page = readFileSync('src/pages/guias/admision-universidad-de-panama-2027.astro', 'utf8');
  it('da las fechas de resultados y marca el costo como dato de prensa', () => {
    expect(page).toContain('11 al 15 de enero de 2027');
    expect(page).toContain('B/.30, según la prensa');
    expect(page).toMatch(/El costo de inscripción de B\/\.30: lo publicó la prensa/);
  });
  it('enlaza a las fuentes oficiales de la UP y la becas del IFARHU enlaza de vuelta', () => {
    expect(page).toContain('diradmision.up.ac.pa');
    expect(page).toContain('facodontologia.up.ac.pa');
    expect(readFileSync('src/pages/guias/becas-ifarhu-2027.astro', 'utf8')).toContain('/guias/admision-universidad-de-panama-2027/');
  });
});
