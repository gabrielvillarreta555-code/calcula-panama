/**
 * CP-ED-001: guías de crédito. Verifica los cálculos de los ejemplos (independientes de las páginas), que las cifras
 * de la Superintendencia de Bancos publicadas cuadren entre sí y que cada guía enlace calculadoras existentes.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { interestForDays, minimumOnlyPlan, monthlyInterestOn, nominalToEffective } from '../src/lib/tools/credit-examples';
import { carFinancing, creditCard } from '../src/lib/tools/calculations';
import { calculateLoan } from '../src/lib/finance/loans';
import { GUIDES } from '../src/data/site';

const SLUGS = ['deuda-con-tarjetas-de-credito-en-panama', 'interes-de-tarjeta-de-credito-en-panama', 'pagar-solo-el-minimo-de-la-tarjeta', 'cuanto-cuesta-financiar-un-auto-en-panama', 'como-calcular-los-intereses-de-una-deuda'];
const page = (slug: string) => readFileSync(`src/pages/guias/${slug}.astro`, 'utf8');

describe('cálculos de las guías de crédito', () => {
  it('interés mensual y tasa efectiva', () => {
    expect(monthlyInterestOn(1000, 21.9)).toBe(18.25);
    expect(monthlyInterestOn(2000, 21.9)).toBe(36.5);
    expect(nominalToEffective(21.9)).toBeCloseTo(24.24, 2);
    expect(nominalToEffective(10)).toBeCloseTo(10.47, 2);
    expect(nominalToEffective(0)).toBe(0);
  });
  it('interés por días con base 365 y 360', () => {
    expect(interestForDays(300, 21.9, 20)).toBe(3.6);
    expect(interestForDays(1000, 12, 90)).toBe(29.59);
    expect(interestForDays(1000, 12, 90, 360)).toBe(30);
    expect(interestForDays(1000, 12, 0)).toBe(0);
    expect(() => interestForDays(-1, 12, 10)).toThrow();
  });
  it('pago mínimo de 1.67% + intereses, mínimo B/.10: plazo, intereses y primer pago', () => {
    const r = minimumOnlyPlan(2000, 21.9, 1.67, 10);
    expect(r.first[0]).toEqual({ payment: 69.9, interest: 36.5, principal: 33.4 });
    expect(r.months).toBe(157);
    expect(r.interest).toBeCloseTo(1995.17, 2);
    expect(r.paid).toBeCloseTo(2000 + r.interest, 2);
    // Cada pago cubre al menos los intereses del mes: el saldo nunca crece.
    expect(r.first.every(p => p.principal > 0)).toBe(true);
    // Un saldo menor que el mínimo en dólares se salda en un mes.
    expect(minimumOnlyPlan(8, 21.9, 1.67, 10).months).toBe(1);
    // Sin interés, el mínimo sigue amortizando.
    expect(minimumOnlyPlan(100, 0, 1.67, 10).interest).toBe(0);
    for (const [b, r, pct, floor] of [[0, 21.9, 1.67, 10], [100, -1, 1.67, 10], [100, 21.9, 0, 10]]) expect(() => minimumOnlyPlan(b!, r!, pct!, floor!)).toThrow();
  });
  it('pagos fijos de la comparación (motor de la calculadora de tarjeta)', () => {
    const f = (p: number) => creditCard({ balance: 2000, annualRate: 21.9, mode: 'fixed', payment: p, minPercent: 0 });
    expect([f(100).months, f(150).months]).toEqual([26, 16]);
    expect(f(100).interest).toBeCloseTo(511.1, 2);
    expect(minimumOnlyPlan(2000, 21.9, 1.67, 10).interest - f(100).interest).toBeGreaterThan(1400);
  });
  it('financiamiento de auto: plazo, abono y FECI (motor de la calculadora de auto)', () => {
    const car = (down: number, rate: number, months: number) => carFinancing({ price: 25000, downPayment: down, annualRate: rate, rateType: 'nominal', months, insurance: 0, bankFees: 0, otherCosts: 0 });
    expect(car(2500, 7.5, 60).payment).toBe(450.85);
    expect(car(2500, 7.5, 72).payment).toBe(389.03);
    expect(car(2500, 7.5, 84).payment).toBe(345.11);
    expect(car(2500, 7.5, 72).totalCar).toBeCloseTo(30509.93, 2);
    expect(car(5000, 7.5, 72).interest).toBeLessThan(car(2500, 7.5, 72).interest);
    expect(car(2500, 8.5, 72).payment).toBe(400.01);
    // Plazo más largo: cuota menor, intereses mayores.
    expect(car(2500, 7.5, 84).interest).toBeGreaterThan(car(2500, 7.5, 60).interest);
  });
  it('préstamo de B/.5,000 al 10% a 36 meses (motor de la calculadora de préstamos)', () => {
    const l = calculateLoan({ principal: 500000, annualRate: 10, rateType: 'nominal', months: 36, insurance: 0, monthlyCharges: 0, upfrontFee: 0 });
    expect(l.regularPayment).toBe(16134);
    expect(l.installments[0]).toMatchObject({ interest: 4167, principal: 11967, balance: 488033 });
    expect(l.interestTotal).toBe(80808);
    // Fórmula de la cuota: P·i / (1 − (1+i)^−n)
    const i = 0.1 / 12;
    expect(Math.round(5000 * i / (1 - (1 + i) ** -36) * 100)).toBe(16134);
  });
});

describe('cifras de la Superintendencia de Bancos (octubre de 2026)', () => {
  it('las variaciones publicadas cuadran con los saldos', () => {
    const v = (a: number, b: number) => +((b / a - 1) * 100).toFixed(1);
    expect(v(2736, 2924)).toBe(6.9);
    expect(v(2237, 2446)).toBe(9.3);   // la SBP publica 9.37% con saldos sin redondear
    expect(v(9917, 10260)).toBe(3.5);  // 3.46% en la SBP
    expect(v(14889, 15631)).toBe(5.0); // 4.98% en la SBP
    expect(2924 + 2446 + 10260).toBeGreaterThanOrEqual(15631 - 2); // componentes del consumo (redondeo)
  });
});

describe('integración de las guías', () => {
  it('están en el índice de guías, con título y descripción adecuados', () => {
    for (const slug of SLUGS) {
      const g = GUIDES.find(x => x.path === `/guias/${slug}/`);
      expect(g, slug).toBeTruthy();
      const s = page(slug);
      const title = s.match(/<EditorialPage title="([^"]+)"/)![1]!;
      const desc = s.match(/description="([^"]+)"/)![1]!;
      expect(title.length, slug).toBeLessThanOrEqual(60);
      expect(desc.length, slug).toBeGreaterThanOrEqual(110);
      expect(desc.length, slug).toBeLessThanOrEqual(160);
    }
  });
  it('enlazan calculadoras y guías que existen, y citan fuentes con fecha', () => {
    for (const slug of SLUGS) {
      const s = page(slug);
      for (const m of s.matchAll(/path: '(\/[^']+)'/g)) {
        const p = m[1]!.replace(/^\//, '').replace(/\/$/, '');
        expect(existsSync(`src/pages/${p}.astro`) || existsSync(`src/pages/${p}/index.astro`), `${slug} → ${m[1]}`).toBe(true);
      }
      expect(s, slug).toMatch(/<CreditSources sources=/);
      expect(s, slug).toMatch(/Actualizado el 2 de diciembre de 2026/);
    }
  });
});
