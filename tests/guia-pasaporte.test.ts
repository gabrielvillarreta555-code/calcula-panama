import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../src/data/site';

// BLS-CP-EXP-001: cada guía de trámites muestra la fecha de verificación, sus fuentes y lo pendiente.
describe('guía pasaporte', () => {
  const page = readFileSync('src/pages/guias/pasaporte-panameno-costo-y-requisitos.astro', 'utf8');
  it('está registrada en GUIDES con un título corto', () => {
    const g = GUIDES.find(x => x.path === '/guias/pasaporte-panameno-costo-y-requisitos/');
    expect(g).toBeTruthy();
    expect(g!.title.length).toBeLessThanOrEqual(90);
  });
  it('muestra la fecha de verificación y usa la lista de fuentes con su tipo', () => {
    expect(page).toContain("Verificado el ${checkedOn}");
    expect(page).toContain('<OfficialSources');
    expect(page).toMatch(/kind: 'oficial'|kind: 'secundaria'/);
  });
  it('es apta para publicidad (primera etapa) y AdSense sigue pausado', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false);
    expect(policy.pages['/guias/pasaporte-panameno-costo-y-requisitos/'].tier).toBe('stage1');
  });
});
