import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { OVERTIME_RULES } from '../src/data/overtime-rules';

// BLS-CP-GROWTH-001: el calendario 2027 explica el pago por trabajar el martes de carnaval con los mismos recargos de la calculadora de horas extras.
describe('calendario 2027: trabajar el martes de carnaval', () => {
  const page = readFileSync('src/pages/guias/calendario-2027-panama.astro', 'utf8');
  it('usa los recargos del Código de Trabajo ya definidos (art. 49: 150 %, art. 48: 50 %)', () => {
    expect(OVERTIME_RULES.day.holiday).toBe(1.5);
    expect(OVERTIME_RULES.day.restDay).toBe(0.5);
    expect(page).toContain("import { OVERTIME_RULES } from '../../data/overtime-rules';");
    expect(page).not.toMatch(/recargo del 150 %/); // el porcentaje sale de la constante, no escrito a mano
  });
  it('el ejemplo coincide con el de MITRADEL: B/.20 de salario diario, B/.30 de recargo, B/.50 en total', () => {
    const daily = 20, surcharge = daily * OVERTIME_RULES.day.holiday;
    expect(surcharge).toBe(30); expect(daily + surcharge).toBe(50);
  });
  it('enlaza la calculadora de horas extras y marca el decreto de oficinas como pendiente', () => {
    expect(page).toContain('calculadoras/horas-extras/');
    expect(page).toContain('Al 24 de diciembre de 2026 no hay decreto para 2027');
    expect(page).toContain("¿Cuánto me pagan si trabajo el martes de carnaval?");
  });
});
