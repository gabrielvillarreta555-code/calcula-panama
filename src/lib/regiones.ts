/**
 * CP-REG-001 · Modelo económico regional (funciones puras, sin DOM; probadas en tests/regiones.test.ts).
 *
 * El INEC publica el PIB por provincia, no por distrito. Para estimar la producción de un distrito se reparte el
 * valor agregado provincial de cada actividad según la parte del distrito en un indicador censal de esa actividad:
 *   - agropecuario → ocupados en actividades agropecuarias (Censo 2023);
 *   - resto de actividades → ocupados no agropecuarios (Censo 2023);
 *   - electricidad y agua → entre la parte no agropecuaria (cota inferior) y el 100 % (cota superior) cuando el distrito
 *     concentra las centrales de la provincia; el punto central es el promedio de ambas cotas.
 * El resultado se contrasta con dos métodos independientes (población y masa de ingresos de los hogares) y el
 * intervalo publicado va del menor al mayor de todos. Son estimaciones de Calcula Panamá, no cifras oficiales.
 */
import type { DistrictCensus, SectorKind } from '../data/regiones/cocle';

export interface Sector { key: string; label: string; value: number; kind: SectorKind }
export interface Method { key: string; label: string; share: number; value: number }
export interface GdpEstimate { central: number; low: number; high: number; centralShare: number; lowShare: number; highShare: number; methods: Method[]; bySector: { key: string; label: string; province: number; district: number }[] }

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const round = (n: number, d = 1) => Math.round(n * 10 ** d) / 10 ** d;

/** Parte de un distrito en el total provincial de un indicador. */
export const shareOf = (d: DistrictCensus, all: DistrictCensus[], pick: (x: DistrictCensus) => number) => pick(d) / sum(all.map(pick));

/** Masa mensual de ingresos de los hogares aproximada con la mediana: viviendas ocupadas × mediana del ingreso del hogar. */
export const householdIncomeMass = (d: DistrictCensus) => d.dwellings * d.medianIncomeHousehold;

/** Parte del distrito en el valor agregado provincial con el reparto sectorial por empleo; `energyShare` en [0, 1]. */
export function sectoralShare(sectors: Sector[], agroShare: number, otherShare: number, energyShare: number) {
  const total = sum(sectors.map(s => s.value));
  const k = (s: Sector) => (s.kind === 'agro' ? agroShare : s.kind === 'energy' ? energyShare : otherShare);
  return sum(sectors.map(s => s.value * k(s))) / total;
}

export function estimateDistrictGdp(d: DistrictCensus, all: DistrictCensus[], sectors: Sector[], provinceGdp: number, energyConcentrated: boolean): GdpEstimate {
  const agro = shareOf(d, all, x => x.employedAgro);
  const other = shareOf(d, all, x => x.employed - x.employedAgro);
  const energyHigh = energyConcentrated ? 1 : other;
  const sLow = sectoralShare(sectors, agro, other, other);
  const sHigh = sectoralShare(sectors, agro, other, energyHigh);
  const sCentral = sectoralShare(sectors, agro, other, (other + energyHigh) / 2);
  const methods: Method[] = [
    { key: 'pop2023', label: 'Población censada 2023', share: shareOf(d, all, x => x.pop2023), value: 0 },
    { key: 'pop2024', label: 'Población proyectada 2024 (INEC)', share: shareOf(d, all, x => x.pop2024), value: 0 },
    { key: 'income', label: 'Masa de ingresos de los hogares (censo)', share: shareOf(d, all, householdIncomeMass), value: 0 },
    { key: 'sector-low', label: 'Empleo por actividad, energía sin concentrar', share: sLow, value: 0 },
    { key: 'sector-central', label: 'Empleo por actividad, punto central', share: sCentral, value: 0 },
    { key: 'sector-high', label: 'Empleo por actividad, toda la energía en el distrito', share: sHigh, value: 0 }
  ].map(m => ({ ...m, value: m.share * provinceGdp }));
  const shares = methods.map(m => m.share);
  const lowShare = Math.min(...shares), highShare = Math.max(...shares);
  const k = (s: Sector) => (s.kind === 'agro' ? agro : s.kind === 'energy' ? (other + energyHigh) / 2 : other);
  const scale = provinceGdp / sum(sectors.map(s => s.value));
  return {
    central: sCentral * provinceGdp, low: lowShare * provinceGdp, high: highShare * provinceGdp,
    centralShare: sCentral, lowShare, highShare, methods,
    bySector: sectors.map(s => ({ key: s.key, label: s.label, province: s.value * scale, district: s.value * scale * k(s) }))
  };
}

/** Tasa de crecimiento anual compuesta entre dos valores separados por `years` años. */
export const cagr = (from: number, to: number, years: number) => (to / from) ** (1 / years) - 1;

/** Proyecta un valor desde `fromYear` hasta cada año de `years` con una tasa anual constante. */
export const project = (value: number, rate: number, fromYear: number, year: number) => value * (1 + rate) ** (year - fromYear);

export interface Scenario { key: string; label: string; gdpRate: number; popRate: number; why: string }
export interface ScenarioResult extends Scenario { gdp: Record<number, number>; pop: Record<number, number>; perCapita: Record<number, number> }

export function runScenarios(baseYear: number, gdp: number, pop: number, scenarios: Scenario[], years: number[]): ScenarioResult[] {
  return scenarios.map(s => {
    const g: Record<number, number> = {}, p: Record<number, number> = {}, pc: Record<number, number> = {};
    for (const y of years) { g[y] = project(gdp, s.gdpRate, baseYear, y); p[y] = project(pop, s.popRate, baseYear, y); pc[y] = g[y]! * 1e6 / p[y]!; }
    return { ...s, gdp: g, pop: p, perCapita: pc };
  });
}

/** Peso de la canasta en un ingreso mensual (proporción). */
export const basketShare = (basket: number, income: number) => (income > 0 ? basket / income : NaN);
