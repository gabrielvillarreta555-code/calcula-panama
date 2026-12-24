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
  it('es apta para publicidad (primera etapa) y AdSense sigue pausado', () => {
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false);
    expect(policy.pages['/guias/admision-universidad-de-panama-2027/'].tier).toBe('stage1');
  });
});

describe('guía admisión UP 2027: contenido', () => {
  const page = readFileSync('src/pages/guias/admision-universidad-de-panama-2027.astro', 'utf8');
  it('da las fechas de resultados y marca el costo como dato de prensa', () => {
    expect(page).toContain('11 al 15 de enero de 2027');
    expect(page).toContain('sin confirmar. La prensa informó B/.30');
    expect(page).toMatch(/El costo de inscripción de B\/\.30: lo publicó la prensa/);
  });
  it('enlaza a las fuentes oficiales de la UP y la becas del IFARHU enlaza de vuelta', () => {
    expect(page).toContain('diradmision.up.ac.pa');
    expect(page).toContain('facodontologia.up.ac.pa');
    expect(readFileSync('src/pages/guias/becas-ifarhu-2027.astro', 'utf8')).toContain('/guias/admision-universidad-de-panama-2027/');
  });
});

describe('guía admisión UP 2027: condiciones de publicación BLS-CP-EST-001', () => {
  const page = readFileSync('src/pages/guias/admision-universidad-de-panama-2027.astro', 'utf8');
  it('cada fila del calendario dice si es oficial, prensa o pendiente', () => {
    const rows = page.slice(page.indexOf('const rows = ['), page.indexOf('];', page.indexOf('const rows = [')));
    const origins = [...rows.matchAll(/origin: '([^']+)'/g)].map(m => m[1]);
    expect(origins.length).toBe(7);
    for (const o of origins) expect(['UP', 'UP y prensa', 'Prensa', 'Pendiente']).toContain(o);
    expect(origins).toContain('Pendiente');
  });
  it('no presenta el costo como definitivo', () => {
    expect(page).not.toMatch(/cuesta B\/\.30|costo es de B\/\.30|Costo:<\/strong> B\/\.30/);
    expect(page).toContain('No está confirmado por la UP');
  });
  it('no inventa fechas del proceso 2028', () => {
    expect(page).not.toMatch(/2028[^.]*(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de 2027/);
    expect(page).toMatch(/no ha anunciado sus fechas/);
  });
  it('separa los procesos especiales de las facultades', () => {
    for (const f of ['Arquitectura', 'Psicología', 'Enfermería', 'Odontología', 'Bellas Artes']) expect(page).toContain(`<strong>${f}`);
  });
});

describe('guía admisión UP 2027: primer semestre y primer ciclo (corrección del 23 dic 2026)', () => {
  const page = readFileSync('src/pages/guias/admision-universidad-de-panama-2027.astro', 'utf8');
  it('la matrícula de primer ingreso y las clases son del primer semestre, con fuente oficial', () => {
    expect(page).toContain("{ step: 'Matrícula de primer ingreso (primer semestre)', when: '1 al 6 de marzo de 2027', origin: 'UP' }");
    expect(page).toContain("{ step: 'Inicio de clases del primer semestre', when: 'Lunes 22 de marzo de 2027', origin: 'UP' }");
    expect(page).toContain('C_Acad_N%C2%B010-26.pdf');
    expect(page).toContain('matrícula de primer ingreso del 1 al 6 de marzo y clases desde el 22 de marzo de 2027');
  });
  it('el primer ciclo de enero queda separado y no se presenta como matrícula de primer ingreso', () => {
    const rows = page.slice(page.indexOf('const rows = ['), page.indexOf('];', page.indexOf('const rows = [')));
    expect(rows).not.toContain('25 al 29 de enero');
    expect(rows).not.toContain('1 de febrero');
    expect(page).toContain('<strong>primer ciclo</strong>, con matrícula del 25 al 29 de enero');
  });
  it('mantiene la preselección del 11 al 15 de enero', () => {
    expect(page).toContain("{ step: 'Resultados de preselección (próximo paso)', when: '11 al 15 de enero de 2027', origin: 'UP' }");
  });
});
