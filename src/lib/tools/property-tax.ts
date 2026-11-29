/**
 * Impuesto de inmuebles (CP-SEO-002). Código Fiscal según la Ley 66 de 2017 (Gaceta Oficial 28388-C),
 * vigente desde el 1 de enero de 2019, y la tabla publicada por la DGI.
 *
 * - Art. 766: tarifa progresiva combinada del patrimonio familiar tributario o la vivienda principal
 *   (0% hasta B/.120,000; 0.50% del excedente hasta B/.700,000; 0.70% del excedente).
 *   Parágrafo 1: primera compra de vivienda con valor catastral de B/.120,000 a B/.300,000, exonerada tres años.
 * - Art. 766-A: tarifa progresiva combinada de los demás inmuebles
 *   (0% hasta B/.30,000; 0.60% hasta B/.250,000; 0.80% hasta B/.500,000; 1.00% del excedente).
 * - Art. 764, num. 12: vivienda principal de una persona con discapacidad, exenta si el valor catastral no excede B/.250,000.
 * - Art. 786: tres partidas (30 de abril, 31 de agosto y 31 de diciembre); una sola si el impuesto no excede B/.10;
 *   recargo del 10% por pago tardío; 10% de descuento por el pago hecho hasta el último día de febrero.
 */
import { roundMoney } from '../calculations';
import { bounded } from './calculations';

export type PropertyRegime = 'principal' | 'general';
export type PropertyExemption = 'none' | 'first-home' | 'disability';
interface Bracket { from: number; upTo: number; rate: number }
export const PROPERTY_BRACKETS: Record<PropertyRegime, Bracket[]> = {
  principal: [
    { from: 0, upTo: 120_000, rate: 0 },
    { from: 120_000, upTo: 700_000, rate: 0.005 },
    { from: 700_000, upTo: Number.POSITIVE_INFINITY, rate: 0.007 },
  ],
  general: [
    { from: 0, upTo: 30_000, rate: 0 },
    { from: 30_000, upTo: 250_000, rate: 0.006 },
    { from: 250_000, upTo: 500_000, rate: 0.008 },
    { from: 500_000, upTo: Number.POSITIVE_INFINITY, rate: 0.01 },
  ],
};
export const FIRST_HOME = { from: 120_000, upTo: 300_000, years: 3 } as const;
export const DISABILITY_CAP = 250_000;
export const PROPERTY_LIMIT = 100_000_000;

export function propertyTax(input: { value: number; regime: PropertyRegime; exemption?: PropertyExemption }) {
  const value = bounded(input.value, 'Valor catastral', 0, PROPERTY_LIMIT);
  if (Math.abs(Math.round(value * 100) - value * 100) > 1e-6) throw new Error('Valor catastral: usa como máximo dos decimales.');
  const regime = input.regime;
  if (!PROPERTY_BRACKETS[regime]) throw new Error('Elige el tipo de inmueble.');
  const exemption = input.exemption ?? 'none';
  if (exemption !== 'none' && regime !== 'principal') throw new Error('Las exoneraciones de primera compra y de discapacidad solo aplican a la vivienda principal o el patrimonio familiar.');

  const tranches = PROPERTY_BRACKETS[regime].map(b => {
    const base = Math.max(0, Math.min(value, b.upTo) - b.from);
    return { from: b.from, upTo: b.upTo, rate: b.rate * 100, base: roundMoney(base), tax: roundMoney(base * b.rate) };
  }).filter(t => t.base > 0);
  const computed = roundMoney(tranches.reduce((s, t) => s + t.tax, 0));

  let exempt = false; let note = '';
  if (exemption === 'first-home') {
    exempt = value >= FIRST_HOME.from && value <= FIRST_HOME.upTo;
    note = exempt ? 'Primera compra de vivienda: exonerada durante tres años desde el permiso de ocupación o la inscripción en el Registro Público (art. 766, parágrafo 1).' : 'La exoneración de primera compra solo aplica con un valor catastral de B/.120,000 a B/.300,000; se aplica la tarifa normal.';
  } else if (exemption === 'disability') {
    exempt = value <= DISABILITY_CAP;
    note = exempt ? 'Vivienda principal de una persona con discapacidad acreditada por la SENADIS: exenta hasta B/.250,000 de valor catastral (art. 764, num. 12).' : 'La exención por discapacidad solo aplica hasta B/.250,000 de valor catastral; se aplica la tarifa normal.';
  }
  const annual = exempt ? 0 : computed;

  // Art. 786: tres partidas; una sola si el impuesto anual no excede B/.10. El último centavo va en la última partida.
  const dueDates = ['30 de abril', '31 de agosto', '31 de diciembre'];
  const installments = annual === 0 ? [] : annual <= 10
    ? [{ due: '31 de diciembre', amount: annual }]
    : (() => { const each = Math.floor((annual * 100) / 3) / 100; return dueDates.map((due, i) => ({ due, amount: i < 2 ? each : roundMoney(annual - 2 * each) })); })();

  return {
    value, regime, annual, computed, exempt, note, tranches, installments,
    /** Pago del impuesto anual hasta el último día de febrero, con el 10% de descuento (art. 786, parágrafo). */
    early: roundMoney(annual * 0.9), earlySaving: roundMoney(annual - roundMoney(annual * 0.9)),
    /** Una partida pagada tarde lleva un recargo del 10%. */
    lateInstallment: installments.length ? roundMoney(installments[0]!.amount * 1.1) : 0,
    effectiveRate: value > 0 ? Math.round((annual / value) * 1_000_000) / 10_000 : 0,
  };
}
