import { describe, expect, it } from 'vitest';
import { PUBLIC_PAY_2026_H2, PUBLIC_PAY_GROUPS, PUBLIC_PAY_SOURCE } from '../src/data/public-pay-calendar';

const weekday = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();
const MONTHS = ['julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

describe('calendario de pagos del sector público, segundo semestre de 2026 (MEF y Contraloría)', () => {
  it('cubre de julio a diciembre en orden', () => expect(PUBLIC_PAY_2026_H2.map(m => m.month)).toEqual(MONTHS));

  it('cada fecha es válida, cae en su mes, en día laborable, y la segunda quincena es posterior a la primera', () => {
    PUBLIC_PAY_2026_H2.forEach((m, i) => {
      for (const [first, second] of Object.values(m.dates)) {
        for (const d of [first, second]) {
          expect(new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10)).toBe(d);
          expect(Number(d.slice(5, 7))).toBe(7 + i);
          expect([0, 6]).not.toContain(weekday(d));
        }
        expect(second > first).toBe(true);
      }
    });
  });

  it('los grupos 1, 2 y 3 cobran en ese orden en cada quincena', () => {
    for (const m of PUBLIC_PAY_2026_H2) for (const q of [0, 1] as const) expect(m.dates.grupo1[q] < m.dates.grupo2[q] && m.dates.grupo2[q] < m.dates.grupo3[q]).toBe(true);
  });

  it('coincide con fechas publicadas: segunda quincena de octubre del 27 al 29 y diciembre del 28 al 30', () => {
    const oct = PUBLIC_PAY_2026_H2[3]!.dates, dic = PUBLIC_PAY_2026_H2[5]!;
    expect([oct.grupo1[1], oct.grupo2[1], oct.grupo3[1]]).toEqual(['2026-10-27', '2026-10-28', '2026-10-29']);
    expect([dic.dates.grupo1[1], dic.dates.grupo2[1], dic.dates.grupo3[1]]).toEqual(['2026-12-28', '2026-12-29', '2026-12-30']);
    expect(dic.thirteenth).toBe('2026-12-04');
  });

  it('cada institución pertenece a un solo grupo y la fuente es el PDF oficial del MEF', () => {
    const all = Object.values(PUBLIC_PAY_GROUPS).flat();
    expect(new Set(all).size).toBe(all.length);
    expect(PUBLIC_PAY_SOURCE.url).toMatch(/^https:\/\/www\.mef\.gob\.pa\/.+Segundo-semestre-del-2026\.pdf$/);
  });
});
