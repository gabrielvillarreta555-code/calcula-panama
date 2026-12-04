import { describe, expect, it } from 'vitest';
import { fairBudget } from '../src/lib/fair-budget';
import { ECON_ARTICLES } from '../src/lib/economia';
import { ECON_PHOTOS } from '../src/data/economia';
import { readFileSync } from 'node:fs';
const slugs = ['presupuesto-escolar', 'costo-carrera-universitaria', 'ferias-cocle-productores'];
describe('CP-ECON-004: ejemplos y evidencia editorial', () => {
  it('recalcula el presupuesto escolar y sus gastos recurrentes', () => {
    const a = ECON_ARTICLES.find(a => a.slug === slugs[0])!;
    expect(180 + 10 * (40 + 35 + 10)).toBe(1030);
    expect(a.body).toContain('B/.1,030');
  });
  it('recalcula duración, costo universitario y matrícula por dependencia', () => {
    expect(8 * (250 + 100 + 5 * 150)).toBe(8800);
    expect(9 * (250 + 100 + 5 * 150)).toBe(9900);
    expect(151231 + 60898).toBe(212129);
    expect(ECON_ARTICLES.find(a => a.slug === slugs[1])!.body).toContain('B/.9,900');
  });
  it('no presenta el censo como empleo ferial ni usa imágenes IA', () => {
    expect(12918 + 31802).toBe(44720);
    for (const slug of slugs) {
      const a = ECON_ARTICLES.find(a => a.slug === slug)!;
      expect(a.reviewed).toBe('2026-12-04');
      expect(ECON_PHOTOS[a.photo!]!.ai).toBeUndefined();
      expect(a.body.match(/<caption>/g)).toHaveLength(2);
      expect(a.method).toMatch(/hipot|didáctico/);
    }
  });
  it('conserva las licencias verificadas de los tres archivos reutilizados', () => {
    const licenses = ['CC BY-SA 4.0','CC BY-SA 4.0','CC0'];
    licenses.forEach((license,i) => {
      const d = JSON.parse(readFileSync(`docs/cp-econ-004/fuentes/licencia-${i}.json`, 'utf8'));
      const page = Object.values(d.query.pages)[0] as any;
      expect(page.imageinfo[0].extmetadata.LicenseShortName.value).toBe(license);
    });
  });
});
describe('equilibrio ferial: límites económicos y monetarios', () => {
  it('recupera costos y distingue pérdidas y ganancias', () => {
    expect(fairBudget(300, 5, 2, 120)).toEqual({breakEven:100, profit:60});
    expect(fairBudget(300, 5, 2, 80).profit).toBe(-60);
    expect(fairBudget(300, 5, 2, 100).profit).toBe(0);
  });
  it('redondea unidades hacia arriba sin error binario en centavos', () => {
    expect(fairBudget(.3, .2, .1, 3)).toEqual({breakEven:3, profit:0});
    expect(fairBudget(10, 5, 2, 4)).toEqual({breakEven:4, profit:2});
  });
  it('no inventa equilibrio con margen nulo o negativo', () => {
    expect(fairBudget(300,2,2,100)).toEqual({breakEven:null,profit:-300});
    expect(fairBudget(0,1,2,100)).toEqual({breakEven:null,profit:-100});
    expect(fairBudget(0,5,2,0)).toEqual({breakEven:0,profit:0});
  });
  it('rechaza no finitos, negativos, fracciones de unidades y valores fuera de rango', () => {
    for (const n of [NaN,Infinity,-1,1000001]) expect(() => fairBudget(n,5,2,100)).toThrow();
    expect(() => fairBudget(10,5,2,1.5)).toThrow();
    expect(fairBudget(1000000,1000000,0,1000000).profit).toBe(999999000000);
  });
});
