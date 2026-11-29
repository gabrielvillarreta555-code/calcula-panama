/**
 * Declaración jurada de renta de persona natural (CP-SEO-002).
 *
 * Sigue el orden del instructivo de la DGI para la declaración de persona natural:
 * renta gravable → deducciones personales (líneas 84 a 89) e incentivo de fondos de jubilación (línea 91)
 * → renta neta gravable → impuesto causado con la tarifa del art. 700 → menos retenciones por salarios (línea 103)
 * → impuesto a pagar o a favor.
 *
 * Topes verificados:
 * - art. 709, num. 2 (Ley 8 de 2010, art. 25): B/.800 a los cónyuges que declaran en forma conjunta;
 * - art. 709, num. 5: intereses hipotecarios de la vivienda principal hasta B/.15,000 al año
 *   (el instructivo de la DGI excluye los préstamos con interés preferencial);
 * - art. 709, num. 6 y 7: intereses de préstamos educativos o del IFARHU y gastos médicos, sin tope;
 * - art. 709, num. 9 (Ley 37 de 2018): gastos escolares hasta B/.3,600 por dependiente; sin tope para
 *   dependientes con la discapacidad que describe el art. 2 de esa ley;
 * - Ley 10 de 1993, art. 6 (instructivo, línea 91): aportes a fondos de jubilación hasta el 10% del ingreso
 *   bruto anual o B/.15,000, lo que resulte menor.
 */
import { calculateAnnualIncomeTax, marginalIncomeTaxRate, roundMoney } from '../calculations';
import { bounded } from './calculations';

export const RETURN_LIMITS = {
  jointDeduction: 800,
  mortgageInterest: 15_000,
  schoolPerDependent: 3_600,
  pensionShare: 0.10,
  pensionCap: 15_000,
  maxDependents: 20,
} as const;

export interface SchoolExpense { amount: number; disability: boolean }
export interface IncomeTaxReturnInput {
  /** Ingresos gravables por salario del año, según la certificación del empleador. */
  salary: number;
  /** Otros ingresos gravables, ya restados sus costos y gastos deducibles. */
  otherIncome?: number;
  joint?: boolean;
  medical?: number;
  mortgageInterest?: number;
  educationInterest?: number;
  school?: SchoolExpense[];
  pension?: number;
  /** Impuesto retenido por el empleador durante el año. */
  withheld?: number;
}
export interface Deduction { key: string; label: string; claimed: number; allowed: number; note: string }

const amount = (n: number | undefined, name: string) => {
  const value = bounded(n ?? 0, name);
  if (Math.abs(Math.round(value * 100) - value * 100) > 1e-6) throw new Error(`${name}: usa como máximo dos decimales.`);
  return value;
};

export function incomeTaxReturn(input: IncomeTaxReturnInput) {
  const salary = amount(input.salary, 'Ingresos por salario');
  const otherIncome = amount(input.otherIncome, 'Otros ingresos gravables');
  const gross = roundMoney(salary + otherIncome);
  if (!(gross > 0)) throw new Error('Escribe tus ingresos gravables del año.');
  const school = input.school ?? [];
  if (school.length > RETURN_LIMITS.maxDependents) throw new Error(`Gastos escolares: hasta ${RETURN_LIMITS.maxDependents} dependientes.`);

  const medical = amount(input.medical, 'Gastos médicos');
  const mortgage = amount(input.mortgageInterest, 'Intereses hipotecarios');
  const education = amount(input.educationInterest, 'Intereses de préstamos educativos');
  const pension = amount(input.pension, 'Aportes a fondos de jubilación');
  const withheld = amount(input.withheld, 'Impuesto retenido');
  const schoolItems = school.map((item, i) => ({ ...item, amount: amount(item.amount, `Gastos escolares del dependiente ${i + 1}`) }));

  const pensionCap = roundMoney(Math.min(gross * RETURN_LIMITS.pensionShare, RETURN_LIMITS.pensionCap));
  const schoolClaimed = roundMoney(schoolItems.reduce((s, d) => s + d.amount, 0));
  const schoolAllowed = roundMoney(schoolItems.reduce((s, d) => s + (d.disability ? d.amount : Math.min(d.amount, RETURN_LIMITS.schoolPerDependent)), 0));

  const deductions: Deduction[] = [
    { key: 'joint', label: 'Cónyuges con declaración conjunta', claimed: input.joint ? RETURN_LIMITS.jointDeduction : 0, allowed: input.joint ? RETURN_LIMITS.jointDeduction : 0, note: 'B/.800 fijos (art. 709, num. 2)' },
    { key: 'medical', label: 'Gastos médicos', claimed: medical, allowed: medical, note: 'Sin tope; en Panamá y no cubiertos por el seguro' },
    { key: 'mortgage', label: 'Intereses hipotecarios de la vivienda principal', claimed: mortgage, allowed: Math.min(mortgage, RETURN_LIMITS.mortgageInterest), note: 'Hasta B/.15,000 al año' },
    { key: 'education', label: 'Intereses de préstamos educativos o del IFARHU', claimed: education, allowed: education, note: 'Sin tope' },
    { key: 'school', label: 'Gastos escolares de dependientes', claimed: schoolClaimed, allowed: schoolAllowed, note: 'Hasta B/.3,600 por dependiente; sin tope con discapacidad' },
    { key: 'pension', label: 'Aportes a fondos de jubilación', claimed: pension, allowed: Math.min(pension, pensionCap), note: `Hasta el 10% del ingreso bruto o B/.15,000: ${pensionCap.toFixed(2)} en tu caso` },
  ].map(d => ({ ...d, claimed: roundMoney(d.claimed), allowed: roundMoney(d.allowed) }));

  const totalDeductions = roundMoney(deductions.reduce((s, d) => s + d.allowed, 0));
  const netTaxable = roundMoney(Math.max(0, gross - totalDeductions));
  const tax = calculateAnnualIncomeTax(netTaxable);
  const taxWithoutDeductions = calculateAnnualIncomeTax(gross);
  const balance = roundMoney(tax - withheld);
  return {
    gross, deductions, totalDeductions, netTaxable, tax, withheld,
    /** Positivo: impuesto a pagar. Negativo: impuesto a favor (línea 108). */
    balance,
    toPay: Math.max(0, balance), inFavor: Math.max(0, -balance),
    savedByDeductions: roundMoney(taxWithoutDeductions - tax),
    /** Porcentaje con dos decimales. */
    effectiveRate: Math.round((tax / gross) * 10000 + Number.EPSILON) / 100,
    marginalRate: marginalIncomeTaxRate(netTaxable) * 100,
    capped: deductions.filter(d => d.allowed < d.claimed),
  };
}
