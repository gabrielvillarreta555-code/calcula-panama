import { describe, expect, it } from 'vitest';
import { incomeTaxReturn, RETURN_LIMITS } from '../src/lib/tools/income-tax-return';

/** Valores calculados a mano con la tarifa del art. 700 y los topes del art. 709 del Código Fiscal. */
describe('incomeTaxReturn: declaración jurada de persona natural', () => {
  it('sin deducciones, la retención anual exacta deja saldo cero', () => {
    const r = incomeTaxReturn({ salary: 24000, withheld: 1950 }); // (24,000 − 11,000) × 15%
    expect(r.tax).toBe(1950);
    expect(r.balance).toBe(0);
    expect(r.toPay).toBe(0);
    expect(r.inFavor).toBe(0);
    expect(r.effectiveRate).toBe(8.13);
  });

  it('los intereses hipotecarios se limitan a B/.15,000 y generan impuesto a favor', () => {
    const r = incomeTaxReturn({ salary: 30000, mortgageInterest: 18000, withheld: 2850 });
    expect(r.deductions.find(d => d.key === 'mortgage')).toMatchObject({ claimed: 18000, allowed: 15000 });
    expect(r.netTaxable).toBe(15000);
    expect(r.tax).toBe(600); // (15,000 − 11,000) × 15%
    expect(r.inFavor).toBe(2250);
    expect(r.savedByDeductions).toBe(2250);
    expect(r.capped.map(d => d.key)).toEqual(['mortgage']);
  });

  it('gastos escolares: B/.3,600 por dependiente y sin tope para el dependiente con discapacidad', () => {
    const r = incomeTaxReturn({ salary: 40000, school: [{ amount: 5000, disability: false }, { amount: 2000, disability: false }, { amount: 6000, disability: true }] });
    const school = r.deductions.find(d => d.key === 'school')!;
    expect(school.claimed).toBe(13000);
    expect(school.allowed).toBe(11600); // 3,600 + 2,000 + 6,000
    expect(r.netTaxable).toBe(28400);
    expect(r.tax).toBe(2610); // 17,400 × 15%
  });

  it('fondo de jubilación: el menor entre el 10% del ingreso bruto y B/.15,000', () => {
    expect(incomeTaxReturn({ salary: 40000, pension: 6000 }).deductions.find(d => d.key === 'pension')!.allowed).toBe(4000);
    expect(incomeTaxReturn({ salary: 200000, pension: 30000 }).deductions.find(d => d.key === 'pension')!.allowed).toBe(15000);
    expect(incomeTaxReturn({ salary: 40000, pension: 3000 }).deductions.find(d => d.key === 'pension')!.allowed).toBe(3000);
  });

  it('declaración conjunta: B/.800 fijos', () => {
    const r = incomeTaxReturn({ salary: 20000, joint: true });
    expect(r.totalDeductions).toBe(RETURN_LIMITS.jointDeduction);
    expect(r.tax).toBe(1230); // (19,200 − 11,000) × 15%
  });

  it('tramo del 25%: B/.5,850 más el 25% del excedente de B/.50,000', () => {
    const r = incomeTaxReturn({ salary: 70000, otherIncome: 10000, medical: 5000, educationInterest: 0, withheld: 13000 });
    expect(r.gross).toBe(80000);
    expect(r.netTaxable).toBe(75000);
    expect(r.tax).toBe(12100); // 5,850 + 25,000 × 25%
    expect(r.inFavor).toBe(900);
    expect(r.marginalRate).toBe(25);
  });

  it('impuesto a pagar cuando la retención no alcanza', () => {
    const r = incomeTaxReturn({ salary: 15000, otherIncome: 5000, withheld: 600 });
    expect(r.tax).toBe(1350); // 9,000 × 15%
    expect(r.toPay).toBe(750);
  });

  it('la renta neta no baja de cero y por debajo de B/.11,000 no hay impuesto', () => {
    const r = incomeTaxReturn({ salary: 12000, medical: 20000, withheld: 150 });
    expect(r.netTaxable).toBe(0);
    expect(r.tax).toBe(0);
    expect(r.inFavor).toBe(150);
    expect(incomeTaxReturn({ salary: 11000 }).tax).toBe(0);
  });

  it('rechaza datos inválidos', () => {
    expect(() => incomeTaxReturn({ salary: 0 })).toThrow(/ingresos/);
    expect(() => incomeTaxReturn({ salary: -1 })).toThrow();
    expect(() => incomeTaxReturn({ salary: 1000.005 })).toThrow(/dos decimales/);
    expect(() => incomeTaxReturn({ salary: 30000, school: Array.from({ length: 21 }, () => ({ amount: 1, disability: false })) })).toThrow(/20 dependientes/);
    expect(() => incomeTaxReturn({ salary: Number.NaN })).toThrow();
  });
});
