import { describe, expect, it } from 'vitest';
import { academicIndex, letterOfIndex, UTP_POINTS } from '../src/lib/tools/academic-index';
import { expansionTools } from '../src/data/expansion-tools';

// BLS-CP-EST-001: índice académico con la escala del Estatuto Universitario de la UTP (arts. 209 a 212).
describe('índice académico universitario', () => {
  it('usa los valores del artículo 209: A 3, B 2, C 1, D y F 0', () => {
    expect(UTP_POINTS).toEqual({ A: 3, B: 2, C: 1, D: 0, F: 0 });
  });
  it('reproduce el ejemplo de la página: A(4) + B(3) + C(3) = 2.10', () => {
    const r = academicIndex([{ letter: 'A', credits: 4 }, { letter: 'B', credits: 3 }, { letter: 'C', credits: 3 }]);
    expect(r.points).toBe(21); expect(r.credits).toBe(10);
    expect(r.term).toBeCloseTo(2.1, 10); expect(r.letter).toBe('B'); expect(r.conditional).toBe(false);
  });
  it('acumulado del ejemplo: 1.80 en 30 créditos más el semestre da 1.875', () => {
    const r = academicIndex([{ letter: 'A', credits: 4 }, { letter: 'B', credits: 3 }, { letter: 'C', credits: 3 }], { index: 1.8, credits: 30 });
    expect(r.totalPoints).toBeCloseTo(75, 10); expect(r.totalCredits).toBe(40);
    expect(r.total).toBeCloseTo(1.875, 10); expect(r.letter).toBe('B');
  });
  it('equivalencias del artículo 211 en sus bordes', () => {
    expect(letterOfIndex(3)).toBe('A'); expect(letterOfIndex(2.5)).toBe('A'); expect(letterOfIndex(2.49)).toBe('B');
    expect(letterOfIndex(1.75)).toBe('B'); expect(letterOfIndex(1.74)).toBe('C'); expect(letterOfIndex(1)).toBe('C');
    expect(letterOfIndex(0.99)).toBeNull(); expect(letterOfIndex(0)).toBeNull();
  });
  it('menos de 1.00 marca condición (art. 212); 1.00 exacto no', () => {
    expect(academicIndex([{ letter: 'D', credits: 3 }, { letter: 'C', credits: 3 }]).conditional).toBe(true);
    expect(academicIndex([{ letter: 'C', credits: 3 }]).conditional).toBe(false);
    expect(academicIndex([{ letter: 'F', credits: 3 }]).term).toBe(0);
  });
  it('los créditos pesan: la materia de más créditos mueve más el índice', () => {
    expect(academicIndex([{ letter: 'A', credits: 5 }, { letter: 'C', credits: 1 }]).term).toBeCloseTo(16 / 6, 10);
    expect(academicIndex([{ letter: 'A', credits: 1 }, { letter: 'C', credits: 5 }]).term).toBeCloseTo(8 / 6, 10);
  });
  it('sin créditos anteriores muestra solo el índice del semestre', () => {
    const r = academicIndex([{ letter: 'B', credits: 3 }], { index: 2, credits: 0 });
    expect(r.total).toBe(2); expect(r.totalCredits).toBe(3);
  });
  it('rechaza datos fuera de rango', () => {
    expect(() => academicIndex([])).toThrow();
    expect(() => academicIndex(Array.from({ length: 21 }, () => ({ letter: 'A' as const, credits: 3 })))).toThrow();
    expect(() => academicIndex([{ letter: 'A', credits: 0 }])).toThrow();
    expect(() => academicIndex([{ letter: 'A', credits: 21 }])).toThrow();
    expect(() => academicIndex([{ letter: 'E' as never, credits: 3 }])).toThrow();
    expect(() => academicIndex([{ letter: 'A', credits: 3 }], { index: 3.5, credits: 10 })).toThrow();
  });
  it('la ficha cita la fuente oficial de la UTP y enlaza el promedio de notas', () => {
    const tool = expansionTools.find(t => t.id === 'academic-index')!;
    expect(tool.path).toBe('/educacion/indice-academico-universitario/');
    expect(tool.sources[0]?.url).toContain('utp.ac.pa');
    expect(tool.checkedOn).toBe('2026-12-22');
    expect(tool.related.map(r => r.path)).toContain('/educacion/promedio-de-notas/');
    const grades = expansionTools.find(t => t.id === 'grades')!;
    expect(grades.related.map(r => r.path)).toContain('/educacion/indice-academico-universitario/');
  });
});

describe('índice académico: redondeo y casos de la autorización BLS-CP-EST-001', () => {
  it('redondea a dos decimales sin error de coma flotante y la letra usa ese valor', async () => {
    const { round2 } = await import('../src/lib/tools/academic-index');
    expect(round2(1.745)).toBe(1.75); expect(round2(2.495)).toBe(2.5); expect(round2(0.995)).toBe(1);
    expect(round2(1.744999)).toBe(1.74); expect(round2(1.875)).toBe(1.88);
    expect(letterOfIndex(1.745)).toBe('B'); expect(letterOfIndex(2.495)).toBe('A');
  });
  it('lo mostrado, la letra y el aviso de condición siempre coinciden', () => {
    // 0.995 se muestra como 1.00: no puede decir «menor de 1.00» al lado de «1.00».
    const r = academicIndex([{ letter: 'C', credits: 1 }], { index: 0.99, credits: 199 });
    expect(r.total).toBeCloseTo(0.99005, 6); expect(r.shown).toBe(0.99); expect(r.conditional).toBe(true);
    const s = academicIndex([{ letter: 'C', credits: 1 }], { index: 0.995, credits: 1 });
    expect(s.shown).toBe(1); expect(s.letter).toBe('C'); expect(s.conditional).toBe(false);
  });
  it('acumulado con muchos créditos anteriores y créditos con decimales', () => {
    const r = academicIndex([{ letter: 'A', credits: 1.5 }, { letter: 'F', credits: 0.5 }], { index: 2.2, credits: 150 });
    expect(r.totalCredits).toBe(152); expect(r.totalPoints).toBeCloseTo(334.5, 10); expect(r.shown).toBe(2.2);
  });
  it('una materia repetida se escribe una sola vez: escribirla dos veces cambia el índice', () => {
    const once = academicIndex([{ letter: 'B', credits: 3 }]);
    const twice = academicIndex([{ letter: 'D', credits: 3 }, { letter: 'B', credits: 3 }]);
    expect(once.shown).toBe(2); expect(twice.shown).toBe(1);
  });
  it('rechaza créditos negativos, no numéricos e índice anterior negativo', () => {
    expect(() => academicIndex([{ letter: 'A', credits: -3 }])).toThrow();
    expect(() => academicIndex([{ letter: 'A', credits: Number.NaN }])).toThrow();
    expect(() => academicIndex([{ letter: 'A', credits: 3 }], { index: -1, credits: 10 })).toThrow();
  });
  it('la ficha identifica la escala de la UTP, explica sus límites y no la atribuye a otras universidades', () => {
    const tool = expansionTools.find(t => t.id === 'academic-index')!;
    expect(tool.intro).toContain('Universidad Tecnológica de Panamá (UTP)');
    expect(tool.intro).toContain('no la atribuye a otras universidades');
    expect(tool.limits.join(' ')).toMatch(/repetida/); expect(tool.limits.join(' ')).toMatch(/redondeado/);
    expect(tool.sourceNote).toContain('Vigencia');
    expect(tool.sources.some(s => s.url.includes('convenios.utp.ac.pa'))).toBe(true);
  });
});
