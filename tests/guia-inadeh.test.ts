import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../src/data/site';

// BLS-CP-GROWTH-005: guía de cursos del INADEH con fuente oficial, fecha de verificación y pendientes.
describe('guía cursos del INADEH', () => {
  const page = readFileSync('src/pages/guias/cursos-gratis-inadeh.astro', 'utf8');
  it('está registrada en GUIDES con un título corto', () => {
    const g = GUIDES.find(x => x.path === '/guias/cursos-gratis-inadeh/');
    expect(g).toBeTruthy();
    expect(g!.title.length).toBeLessThanOrEqual(90);
  });
  it('enlaza el portal oficial de preinscripción y marca las fuentes secundarias', () => {
    expect(page).toContain('https://digital.inadeh.edu.pa/preinscrip/');
    expect(page).toContain("kind: 'oficial'");
    expect(page).toContain("kind: 'secundaria'");
    expect(page).toContain("Verificado el ${checkedOn}");
  });
  it('no inventa las fechas de 2027', () => {
    expect(page).toContain('Las fechas de 2027 aún no están anunciadas');
  });
  it('AdSense sigue pausado', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false);
    expect(policy.pages['/guias/cursos-gratis-inadeh/']).toBeTruthy();
  });
});
