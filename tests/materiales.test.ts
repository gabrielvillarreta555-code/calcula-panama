import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FT3_TO_M3, OBRA_GRIS, wallMaterials } from '../src/lib/tools/materials';
import { expansionTools } from '../src/data/expansion-tools';

// BLS-CP-EXP-001: calculadora de materiales para paredes con las cantidades de la Contraloría (Obra Gris V10.4).
describe('materiales para paredes', () => {
  it('usa las cantidades por metro cuadrado de la Contraloría', () => {
    expect(OBRA_GRIS).toEqual({ blocksPerM2: 12, wallCementBags: 0.22, wallSandFt3: 0.66, plasterCementBags: 0.22, plasterSandFt3: 0.66 });
    expect(FT3_TO_M3).toBeCloseTo(0.3048 ** 3, 12);
  });
  it('reproduce el ejemplo de la página: 4 × 2.5 m, ventana de 1 m², dos caras', () => {
    const r = wallMaterials({ length: 4, height: 2.5, openings: 1, faces: 2, waste: 0 });
    expect(r.area).toBeCloseTo(9, 10);
    expect(r.blocks).toBe(108);
    expect(r.wallCement).toBeCloseTo(1.98, 10); expect(r.plasterCement).toBeCloseTo(3.96, 10);
    expect(r.cement).toBeCloseTo(5.94, 10); expect(r.cementBags).toBe(6);
    expect(r.sandFt3).toBeCloseTo(17.82, 10); expect(r.sandM3).toBeCloseTo(0.5046, 4);
  });
  it('sin repello solo cuenta la pared y el desperdicio multiplica todo', () => {
    const base = wallMaterials({ length: 10, height: 1, openings: 0, faces: 0, waste: 0 });
    expect(base.blocks).toBe(120); expect(base.plasterCement).toBe(0); expect(base.cementBags).toBe(3);
    const extra = wallMaterials({ length: 10, height: 1, openings: 0, faces: 0, waste: 10 });
    expect(extra.blocks).toBe(132); expect(extra.cement).toBeCloseTo(2.42, 10);
  });
  it('redondea hacia arriba sin sumar uno por errores de coma flotante', () => {
    expect(wallMaterials({ length: 1, height: 1, openings: 0, faces: 0, waste: 0 }).blocks).toBe(12);
    expect(wallMaterials({ length: 0.5, height: 1, openings: 0, faces: 0, waste: 0 }).blocks).toBe(6);
  });
  it('casos límite: pared mínima, pared máxima, desperdicio máximo y hueco casi igual a la pared', () => {
    expect(wallMaterials({ length: 0.1, height: 0.1, openings: 0, faces: 0, waste: 0 }).blocks).toBe(1);
    const big = wallMaterials({ length: 1000, height: 20, openings: 0, faces: 2, waste: 0 });
    expect(big.blocks).toBe(240000); expect(big.cementBags).toBe(13200); expect(big.sandM3).toBeCloseTo(20000 * 1.98 * FT3_TO_M3, 6);
    const max = wallMaterials({ length: 2, height: 2, openings: 0, faces: 1, waste: 50 });
    expect(max.blocks).toBe(72); expect(max.cement).toBeCloseTo(4 * 0.44 * 1.5, 10);
    const thin = wallMaterials({ length: 2, height: 2, openings: 3.99, faces: 0, waste: 0 });
    expect(thin.area).toBeCloseTo(0.01, 10); expect(thin.blocks).toBe(1); expect(thin.cementBags).toBe(1);
  });
  it('las unidades del resultado: sacos enteros hacia arriba y arena en pie³ y m³ coherentes', () => {
    const r = wallMaterials({ length: 4, height: 2.5, openings: 1, faces: 2, waste: 10 });
    expect(r.blocks).toBe(119); expect(r.cement).toBeCloseTo(6.534, 10); expect(r.cementBags).toBe(7);
    expect(r.sandFt3).toBeCloseTo(19.602, 10); expect(r.sandM3).toBeCloseTo(19.602 * 0.028316846592, 10);
  });
  it('rechaza datos imposibles', () => {
    expect(() => wallMaterials({ length: 2, height: 2, openings: 4, faces: 0, waste: 0 })).toThrow('Puertas y ventanas');
    expect(() => wallMaterials({ length: 0, height: 2, openings: 0, faces: 0, waste: 0 })).toThrow('Largo');
    expect(() => wallMaterials({ length: 2, height: 25, openings: 0, faces: 0, waste: 0 })).toThrow('Alto');
    expect(() => wallMaterials({ length: 2, height: 2, openings: 0, faces: 3, waste: 0 })).toThrow('Caras');
    expect(() => wallMaterials({ length: 2, height: 2, openings: 0, faces: 1, waste: 60 })).toThrow('Desperdicio');
  });
  it('es una herramienta aparte de la guía de permisos, apta para publicidad y con fuente oficial', () => {
    const tool = expansionTools.find(t => t.id === 'materials')!;
    expect(tool.path).toBe('/vivienda/materiales-para-paredes/');
    expect(tool.sources.every(s => s.url.startsWith('https://www.contraloria.gob.pa/'))).toBe(true);
    const policy = JSON.parse(readFileSync('src/data/ad-policy.json', 'utf8'));
    expect(policy.active).toBe(false); expect(policy.pages[tool.path].tier).toBe('stage1');
  });
});
