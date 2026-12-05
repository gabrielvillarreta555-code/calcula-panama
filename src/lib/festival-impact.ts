export interface FestivalInputs { visitors: number; spend: number; localShare: number; merchants: number; cost: number; investment: number }
/** Visitor purchases are counted once; organization spending is reported separately. */
export function festivalImpact(x: FestivalInputs) {
  const { visitors, spend, localShare, merchants, cost, investment } = x;
  if (![visitors,spend,localShare,merchants,cost,investment].every(Number.isFinite)
    || !Number.isInteger(visitors) || !Number.isInteger(merchants) || merchants < 1
    || visitors < 0 || visitors > 1_000_000 || merchants > 1_000_000
    || [spend,cost,investment].some(n => n < 0 || n > 1_000_000)
    || localShare < 0 || localShare > 100) throw new RangeError('Revisa los valores y límites del escenario.');
  const cents = (n: number) => Math.round(n * 100);
  const totalCents = visitors * cents(spend);
  const localCents = Math.round(totalCents * localShare / 100);
  const perMerchant = localCents / merchants / 100;
  return { total: totalCents / 100, local: localCents / 100, perMerchant,
    operatingBalance: perMerchant - cents(cost) / 100, investment: cents(investment) / 100 };
}
