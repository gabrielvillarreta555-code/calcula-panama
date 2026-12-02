/**
 * Cálculos de las guías de crédito (CP-ED-001). Importes en dólares; internamente en centésimos enteros.
 * Complementan a creditCard() y carFinancing(): mismas convenciones de redondeo (interés mensual al centésimo).
 */
const toCents = (n: number) => Math.round(n * 100);

/**
 * Pago mínimo con la fórmula que publican varios emisores en sus contratos y en la tabla comparativa de la
 * Superintendencia de Bancos: un porcentaje del saldo más los intereses del mes, con un mínimo en dólares.
 * Se supone que no hay compras nuevas ni cargos adicionales.
 */
export function minimumOnlyPlan(balance: number, annualRate: number, principalPercent: number, floor: number) {
  if (!(balance > 0) || !(annualRate >= 0) || !(principalPercent > 0) || !(floor >= 0)) throw new Error('Datos inválidos.');
  let b = toCents(balance), months = 0, interestTotal = 0, paid = 0;
  const minFloor = toCents(floor), first: { payment: number; interest: number; principal: number }[] = [];
  while (b > 0) {
    if (++months > 1200) throw new Error('El plan supera 100 años.');
    const interest = Math.round(b * annualRate / 1200);
    const due = b + interest;
    const payment = Math.min(due, Math.max(minFloor, Math.round(b * principalPercent / 100) + interest));
    if (months <= 12) first.push({ payment: payment / 100, interest: interest / 100, principal: (payment - interest) / 100 });
    b = due - payment; interestTotal += interest; paid += payment;
  }
  return { months, years: months / 12, interest: interestTotal / 100, paid: paid / 100, first };
}

/** Interés simple por días (ej. un adelanto de efectivo): capital × tasa anual × días ÷ base. */
export function interestForDays(principal: number, annualRate: number, days: number, base: 360 | 365 = 365) {
  if (!(principal >= 0) || !(annualRate >= 0) || !(days >= 0)) throw new Error('Datos inválidos.');
  return Math.round(principal * 100 * annualRate / 100 * days / base) / 100;
}

/** Tasa efectiva anual equivalente a una tasa nominal anual con capitalización mensual: (1 + r/12)^12 − 1. */
export const nominalToEffective = (nominal: number) => (Math.expm1(12 * Math.log1p(nominal / 1200))) * 100;

/** Interés de un mes sobre un saldo, redondeado al centésimo: saldo × tasa ÷ 12. */
export const monthlyInterestOn = (balance: number, annualRate: number) => Math.round(balance * 100 * annualRate / 1200) / 100;
