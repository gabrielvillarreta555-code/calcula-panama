import { describe, expect, it } from 'vitest';
import { propertyTax } from '../src/lib/tools/property-tax';

/** Valores calculados a mano con los arts. 766 y 766-A del Código Fiscal (Ley 66 de 2017). */
describe('propertyTax: impuesto de inmuebles', () => {
  it('vivienda principal: solo tributa el excedente de B/.120,000 al 0.50%', () => {
    const r = propertyTax({ value: 180000, regime: 'principal' });
    expect(r.annual).toBe(300); // 60,000 × 0.50%
    expect(r.installments).toEqual([{ due: '30 de abril', amount: 100 }, { due: '31 de agosto', amount: 100 }, { due: '31 de diciembre', amount: 100 }]);
    expect(r.early).toBe(270);
    expect(r.earlySaving).toBe(30);
    expect(r.lateInstallment).toBe(110);
    expect(propertyTax({ value: 120000, regime: 'principal' }).annual).toBe(0);
  });

  it('vivienda principal por encima de B/.700,000: 0.50% y luego 0.70%', () => {
    const r = propertyTax({ value: 900000, regime: 'principal' });
    expect(r.annual).toBe(4300); // 580,000 × 0.50% + 200,000 × 0.70%
    expect(r.tranches.map(t => t.tax)).toEqual([0, 2900, 1400]);
  });

  it('otros inmuebles: tarifa progresiva combinada del art. 766-A', () => {
    expect(propertyTax({ value: 30000, regime: 'general' }).annual).toBe(0);
    expect(propertyTax({ value: 200000, regime: 'general' }).annual).toBe(1020); // 170,000 × 0.60%
    expect(propertyTax({ value: 600000, regime: 'general' }).annual).toBe(4320); // 1,320 + 2,000 + 1,000
  });

  it('impuesto de hasta B/.10: una sola partida al 31 de diciembre', () => {
    const r = propertyTax({ value: 31000, regime: 'general' });
    expect(r.annual).toBe(6);
    expect(r.installments).toEqual([{ due: '31 de diciembre', amount: 6 }]);
  });

  it('las tres partidas suman exactamente el impuesto anual', () => {
    const r = propertyTax({ value: 50001, regime: 'general' }); // 20,001 × 0.60% = 120.006 → 120.01
    expect(r.annual).toBe(120.01);
    expect(r.installments.map(i => i.amount)).toEqual([40, 40, 40.01]);
  });

  it('primera compra de vivienda: exonerada de B/.120,000 a B/.300,000', () => {
    const inRange = propertyTax({ value: 250000, regime: 'principal', exemption: 'first-home' });
    expect(inRange.exempt).toBe(true);
    expect(inRange.annual).toBe(0);
    expect(inRange.computed).toBe(650);
    expect(inRange.installments).toEqual([]);
    const outside = propertyTax({ value: 350000, regime: 'principal', exemption: 'first-home' });
    expect(outside.exempt).toBe(false);
    expect(outside.annual).toBe(1150);
    expect(outside.note).toMatch(/solo aplica/);
  });

  it('vivienda principal de una persona con discapacidad: exenta hasta B/.250,000', () => {
    expect(propertyTax({ value: 240000, regime: 'principal', exemption: 'disability' }).annual).toBe(0);
    expect(propertyTax({ value: 260000, regime: 'principal', exemption: 'disability' }).annual).toBe(700);
  });

  it('rechaza datos inválidos', () => {
    expect(() => propertyTax({ value: -1, regime: 'general' })).toThrow();
    expect(() => propertyTax({ value: 1000.005, regime: 'general' })).toThrow(/dos decimales/);
    expect(() => propertyTax({ value: 200000, regime: 'general', exemption: 'first-home' })).toThrow(/vivienda principal/);
    expect(() => propertyTax({ value: 200000, regime: 'otro' as never })).toThrow();
  });
});
