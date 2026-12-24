import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { PUBLIC_PAY_2026_H2, PUBLIC_PAY_2027_H1, PUBLIC_PAY_GROUPS, PUBLIC_PAY_SOURCE, PUBLIC_PAY_SOURCE_2027_H1 } from '../src/data/public-pay-calendar';
import { holidayLabel } from '../src/lib/tools/calculations';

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

describe('calendario de pagos del sector público, primer semestre de 2027 (MEF y Contraloría)', () => {
  it('cubre de enero a junio en orden', () => expect(PUBLIC_PAY_2027_H1.map(m => m.month)).toEqual(['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio']));

  it('cada fecha es válida, cae en su mes, en día hábil sin feriado, y la segunda quincena es posterior a la primera', () => {
    PUBLIC_PAY_2027_H1.forEach((m, i) => {
      for (const [first, second] of Object.values(m.dates)) {
        for (const d of [first, second]) {
          expect(new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10)).toBe(d);
          expect(Number(d.slice(5, 7))).toBe(1 + i);
          expect([0, 6]).not.toContain(weekday(d));
          expect(holidayLabel(d)).toBeFalsy();
        }
        expect(second > first).toBe(true);
      }
    });
  });

  it('los grupos cobran en orden 1, 2 y 3 (en junio, los grupos 2 y 3 comparten el 14 en la primera quincena)', () => {
    for (const m of PUBLIC_PAY_2027_H1) for (const q of [0, 1] as const) expect(m.dates.grupo1[q] < m.dates.grupo2[q] && m.dates.grupo2[q] <= m.dates.grupo3[q]).toBe(true);
    expect(PUBLIC_PAY_2027_H1[5]!.dates.grupo2[0]).toBe('2027-06-14');
    expect(PUBLIC_PAY_2027_H1[5]!.dates.grupo3[0]).toBe('2027-06-14');
  });

  it('coincide con el documento: enero del 13 al 15 y del 27 al 29, jubilados el 5 y el 18, décimo aproximado el 19 de febrero', () => {
    const ene = PUBLIC_PAY_2027_H1[0]!.dates;
    expect([ene.grupo1[0], ene.grupo2[0], ene.grupo3[0]]).toEqual(['2027-01-13', '2027-01-14', '2027-01-15']);
    expect([ene.grupo1[1], ene.grupo2[1], ene.grupo3[1]]).toEqual(['2027-01-27', '2027-01-28', '2027-01-29']);
    expect(ene.jubilados).toEqual(['2027-01-05', '2027-01-18']);
    expect(PUBLIC_PAY_2027_H1[1]!.thirteenth).toBe('2027-02-19');
    expect(PUBLIC_PAY_2027_H1.filter(m => m.thirteenth)).toHaveLength(1);
  });

  it('la fuente es el PDF oficial del MEF del primer semestre de 2027', () => {
    expect(PUBLIC_PAY_SOURCE_2027_H1.url).toMatch(/^https:\/\/www\.mef\.gob\.pa\/wp-content\/uploads\/2026\/12\/CALENDARIO-DE-PAGO-PRIMER-SEMESTRE-2027\.pdf$/);
    expect(PUBLIC_PAY_SOURCE_2027_H1.consultedOn).toBe('2026-12-22');
  });
});

describe('textos de la página del calendario de quincenas 2027', () => {
  const page = readFileSync('src/pages/guias/calendario-de-quincenas-2027.astro', 'utf8');
  it('no dice que el calendario no se ha publicado ni da las fechas por seguidas', () => {
    expect(page).not.toMatch(/aún no se ha publicado|todavía no se ha publicado|días hábiles seguidos/);
    expect(page).toContain('Las fechas no siempre son días seguidos');
  });
  it('los datos confirman que hay fechas no consecutivas y una fecha compartida', () => {
    const june = PUBLIC_PAY_2027_H1.find(m => m.month === 'junio')!;
    expect(june.dates.grupo2[0]).toBe(june.dates.grupo3[0]);
    const feb = PUBLIC_PAY_2027_H1.find(m => m.month === 'febrero')!;
    expect([feb.dates.grupo2[0], feb.dates.grupo3[0]]).toEqual(['2027-02-12', '2027-02-15']);
  });
});
