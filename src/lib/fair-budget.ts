/** Un producto y un período; valores en centésimos para evitar errores de redondeo monetario. */
export function fairBudget(fixed: number, price: number, variable: number, units: number) {
  if (![fixed, price, variable, units].every(n => Number.isFinite(n) && n >= 0 && n <= 1_000_000)
      || !Number.isInteger(units)) throw new RangeError('Introduce importes entre 0 y 1,000,000 y unidades enteras.');
  const cents = (n: number) => Math.round(n * 100);
  const margin = cents(price) - cents(variable);
  return { breakEven: margin > 0 ? Math.ceil(cents(fixed) / margin) : null,
    profit: (units * margin - cents(fixed)) / 100 };
}
