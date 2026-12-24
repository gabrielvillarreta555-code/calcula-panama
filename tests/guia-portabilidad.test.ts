import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../src/data/site';

// BLS-CP-GROWTH-005: portabilidad con qué hacer si falla, si la línea no activa y cómo recuperar el número.
describe('guía portabilidad numérica', () => {
  const page = readFileSync('src/pages/guias/portabilidad-numerica-panama.astro', 'utf8');
  it('está registrada en GUIDES con un título corto', () => {
    const g = GUIDES.find(x => x.path === '/guias/portabilidad-numerica-panama/');
    expect(g).toBeTruthy();
    expect(g!.title.length).toBeLessThanOrEqual(90);
  });
  it('explica el fallo, la línea sin activar y la vuelta a la compañía anterior', () => {
    expect(page).toContain('id="si-falla"');
    expect(page).toContain('Sigue sin activarse');
    expect(page).toContain('vuelves a tu compañía anterior');
    expect(page).toContain('id="reclamo"');
  });
  it('cita fuentes oficiales de la ASEP y marca lo pendiente', () => {
    expect(page).toContain('asep.gob.pa');
    expect(page).toContain("kind: 'oficial'");
    expect(page).toContain('saldo prepago');
  });
  it('queda sin publicidad hasta la decisión del CEO', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false);
    expect(policy.pages['/guias/portabilidad-numerica-panama/'].tier).toBe('never');
  });
});
