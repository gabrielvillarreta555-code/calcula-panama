/**
 * CP-REG-001 · Observatorios regionales.
 * 1) Coherencia de los datos oficiales: los seis distritos suman exactamente los totales provinciales del censo.
 * 2) Modelo: la estimación central queda dentro del intervalo, el reparto sectorial suma el PIB provincial y las tasas
 *    de los escenarios se derivan de las series oficiales.
 * 3) Texto: cada cifra que publica la interpretación se recalcula aquí desde los datos de origen.
 * 4) Publicación: solo las regiones publicadas tienen página, política de publicidad y fotos con licencia.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { COCLE_CENSUS_TOTAL, COCLE_DISTRICTS, COCLE_GDP, COCLE_SECTORS_2024, PANAMA_CENSUS, PENONOME_CORREGIMIENTOS, RESTO_URBANO_BASKET, WIND_2025, COCLE_LABOR_2025, PENONOME_CABECERA_INCOME, PANAMA_GDP_2024 } from '../src/data/regiones/cocle';
import { PUBLISHED_REGIONS, REGIONS, regionPath } from '../src/data/regiones';
import { REGION_SOURCES } from '../src/data/regiones/sources';
import { PENONOME } from '../src/data/regiones/penonome';
import { basketShare, cagr, estimateDistrictGdp, householdIncomeMass, project, runScenarios, sectoralShare, shareOf } from '../src/lib/regiones';
import { ECON_PHOTOS } from '../src/data/economia';
import { AD_POLICY } from '../src/data/ad-policy';

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const fix = (n: number, d = 1) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pen = COCLE_DISTRICTS.find(d => d.key === 'penonome')!;
const gdp2024 = COCLE_GDP.current.at(-1)!;
const est = estimateDistrictGdp(pen, COCLE_DISTRICTS, COCLE_SECTORS_2024, gdp2024, true);
const text = Object.values(PENONOME.texts).map(t => t.html).join(' ') + ' ' + PENONOME.lede;
const has = (s: string) => expect(text, `el texto debe mostrar «${s}»`).toContain(s);

describe('datos oficiales de Coclé', () => {
  it('los distritos suman los totales provinciales del censo y de la proyección', () => {
    for (const k of ['pop2000', 'pop2010', 'pop2023', 'pop2024', 'dwellings', 'employed', 'employedAgro', 'unemployed', 'noWater', 'dirtFloor', 'noPower', 'noInternet', 'noSanitation', 'firewood'] as const)
      expect(sum(COCLE_DISTRICTS.map(d => d[k])), k).toBe(COCLE_CENSUS_TOTAL[k]);
    expect(sum(COCLE_DISTRICTS.map(d => d.area))).toBeCloseTo(COCLE_CENSUS_TOTAL.area, 1);
  });
  it('los corregimientos de Penonomé suman la población y la superficie del distrito', () => {
    expect(PENONOME_CORREGIMIENTOS).toHaveLength(16);
    expect(sum(PENONOME_CORREGIMIENTOS.map(c => c.pop2023))).toBe(pen.pop2023);
    expect(Math.abs(sum(PENONOME_CORREGIMIENTOS.map(c => c.area)) - pen.area)).toBeLessThan(0.15); // el cuadro redondea cada superficie a una décima
  });
  it('las actividades de Coclé suman el valor agregado publicado (con su diferencia estadística)', () => {
    const total = sum(COCLE_SECTORS_2024.map(s => s.value));
    expect(total).toBeCloseTo(2341.7, 1);
    expect(Math.abs(total - 2345.2)).toBeLessThan(5);
  });
  it('la energía eólica suma lo que publica la ASEP', () => {
    expect(sum(WIND_2025.plants.map(p => p.mw))).toBe(WIND_2025.totalMw);
    expect(sum(WIND_2025.plants.map(p => p.gwh))).toBeCloseTo(WIND_2025.totalGwh, 2);
    expect(WIND_2025.totalGwh / WIND_2025.nationalGwh * 100).toBeCloseTo(WIND_2025.shareGenerationPct, 1);
    expect(WIND_2025.totalMw / WIND_2025.nationalMw * 100).toBeCloseTo(WIND_2025.shareCapacityPct, 1);
  });
  it('las series tienen la misma longitud', () => {
    expect(COCLE_GDP.current).toHaveLength(COCLE_GDP.years.length);
    expect(COCLE_GDP.volume).toHaveLength(COCLE_GDP.years.length);
    expect(RESTO_URBANO_BASKET.restoUrbano).toHaveLength(RESTO_URBANO_BASKET.months.length);
    expect(RESTO_URBANO_BASKET.panamaSanMiguelito).toHaveLength(RESTO_URBANO_BASKET.months.length);
  });
});

describe('modelo de producción distrital', () => {
  it('el reparto sectorial con la misma parte en todo devuelve esa parte', () => {
    expect(sectoralShare(COCLE_SECTORS_2024, 0.3, 0.3, 0.3)).toBeCloseTo(0.3, 10);
  });
  it('la suma de los seis distritos con la misma regla reconstruye el PIB provincial (sin energía concentrada)', () => {
    const total = sum(COCLE_DISTRICTS.map(d => estimateDistrictGdp(d, COCLE_DISTRICTS, COCLE_SECTORS_2024, gdp2024, false).central));
    expect(total).toBeCloseTo(gdp2024, 6);
  });
  it('el punto central de Penonomé está dentro del intervalo y el intervalo cubre todos los métodos', () => {
    expect(est.low).toBeLessThanOrEqual(est.central);
    expect(est.central).toBeLessThanOrEqual(est.high);
    for (const m of est.methods) { expect(m.value).toBeGreaterThanOrEqual(est.low - 1e-9); expect(m.value).toBeLessThanOrEqual(est.high + 1e-9); }
    expect(Math.round(est.central)).toBe(1117);
    expect(Math.round(est.low)).toBe(997);
    expect(Math.round(est.high)).toBe(1160);
    expect(sum(est.bySector.map(s => s.province))).toBeCloseTo(gdp2024, 6);
    expect(sum(est.bySector.map(s => s.district))).toBeCloseTo(est.central, 6);
  });
  it('las tasas de los escenarios se derivan de las series oficiales', () => {
    const v = COCLE_GDP.volume;
    const [cons, base, din] = PENONOME.scenarios;
    expect(cons!.gdpRate).toBeCloseTo(cagr(v[0]!, v[6]!, 6), 4);
    expect(base!.gdpRate).toBeCloseTo(cagr(v[4]!, v[6]!, 2), 4);
    expect(din!.gdpRate).toBeCloseTo(v[6]! / v[5]! - 1, 4);
    expect(cons!.popRate).toBeCloseTo(cagr(COCLE_CENSUS_TOTAL.pop2010, COCLE_CENSUS_TOTAL.pop2023, 13), 4);
    expect(base!.popRate).toBeCloseTo(cagr(pen.pop2010, pen.pop2023, 13), 4);
    expect(din!.popRate).toBeCloseTo(cagr(pen.pop2000, pen.pop2010, 10), 4);
  });
  it('proyecta con interés compuesto y calcula el peso de la canasta', () => {
    expect(project(100, 0.1, 2024, 2026)).toBeCloseTo(121, 10);
    expect(basketShare(351.15, 600)).toBeCloseTo(0.58525, 5);
    expect(basketShare(351.15, 0)).toBeNaN();
  });
});

describe('las cifras del texto de Penonomé coinciden con los datos', () => {
  it('peso en Coclé y crecimiento', () => {
    has(`${fix(pen.area / COCLE_CENSUS_TOTAL.area * 100)} %`);
    has(pen.pop2023.toLocaleString('en-US'));
    has(`${fix(shareOf(pen, COCLE_DISTRICTS, d => d.pop2023) * 100)} %`);
    has(`${fix((pen.pop2023 / pen.pop2010 - 1) * 100)} %`);
    has(`(${fix((COCLE_CENSUS_TOTAL.pop2023 / COCLE_CENSUS_TOTAL.pop2010 - 1) * 100)} %)`);
    has(`(${fix((PANAMA_CENSUS.pop2023 / PANAMA_CENSUS.pop2010 - 1) * 100)} %)`);
    has(`${fix(shareOf(pen, COCLE_DISTRICTS, d => d.employed) * 100)} %`);
    has(`${fix(shareOf(pen, COCLE_DISTRICTS, d => d.employedAgro) * 100)} %`);
    has(`${fix(pen.employedAgro / pen.employed * 100)} %`);
    has(`${fix(COCLE_CENSUS_TOTAL.employedAgro / COCLE_CENSUS_TOTAL.employed * 100)} %`);
    expect(Math.round(PENONOME_CORREGIMIENTOS[0]!.pop2023 / pen.pop2023 * 4)).toBe(1); // «uno de cada cuatro»
  });
  it('producción, intervalo y por habitante', () => {
    has(`${Math.round(est.central).toLocaleString('en-US')} millones de balboas en 2024`);
    has(`${fix(est.centralShare * 100)} %`);
    has(`${Math.round(est.low)} a ${Math.round(est.high).toLocaleString('en-US')} millones`);
    // Por habitante: el rango cruza el promedio de Coclé, así que el texto no puede afirmar que lo supere.
    const pcLow = est.low * 1e6 / pen.pop2024, pcHigh = est.high * 1e6 / pen.pop2024;
    expect(pcLow).toBeLessThan(COCLE_GDP.perCapitaCurrent2024); expect(pcHigh).toBeGreaterThan(COCLE_GDP.perCapitaCurrent2024);
    has(`unos ${(Math.round(pcLow / 100) * 100).toLocaleString('en-US')} a ${(Math.round(pcHigh / 100) * 100).toLocaleString('en-US')} balboas`);
    has(`(${Math.round(COCLE_GDP.perCapitaCurrent2024).toLocaleString('en-US')})`); has(`(${Math.round(PANAMA_GDP_2024.perCapitaCurrent).toLocaleString('en-US')})`);
    expect(text).not.toMatch(/produce más por habitante|algo más que el promedio de Coclé|métodos independientes|Allí trabaja/);
    expect(Math.round(est.central * 1e6 / pen.pop2024 / 1000)).toBe(10); // «unos 10,000 balboas»
    expect(est.central * 1e6 / pen.pop2024).toBeGreaterThan(COCLE_GDP.perCapitaCurrent2024);
  });
  it('energía', () => {
    has(`${WIND_2025.totalMw} megavatios`); has(`${WIND_2025.shareCapacityPct} %`); has(`${WIND_2025.shareGenerationPct} %`);
    has(`${fix(WIND_2025.totalGwh)} gigavatios hora`);
    has(`${Math.round(WIND_2025.totalGwh / (WIND_2025.totalMw * 8.76) * 100)} % de su capacidad`);
    const sectorLow = est.methods.find(m => m.key === 'sector-low')!.value, sectorHigh = est.methods.find(m => m.key === 'sector-high')!.value;
    expect(Math.round(est.central - sectorLow)).toBe(43); expect(Math.round(sectorHigh - est.central)).toBe(43); has('unos 43 millones');
  });
  it('bolsillo', () => {
    has(`${pen.medianIncomeHousehold} balboas al mes o menos`); has(`ganaba ${pen.medianIncomeWorker} o menos`);
    has(`${PENONOME_CABECERA_INCOME.medianIncomeHousehold.toLocaleString('en-US')} y ${PENONOME_CABECERA_INCOME.medianIncomeWorker} balboas`);
    has(`${pen.dwellings.toLocaleString('en-US')} hogares`);
    has(`${Math.round(householdIncomeMass(pen) * 12 / 1e6)} millones al año`);
    expect(Math.round(est.central / (householdIncomeMass(pen) * 12 / 1e6))).toBe(5); // «una quinta parte»
    has(`hogar (${PENONOME_CABECERA_INCOME.medianIncomeHousehold.toLocaleString('en-US')} balboas) duplica`); expect(PENONOME_CABECERA_INCOME.medianIncomeHousehold).toBe(2 * pen.medianIncomeHousehold);
    has(`(${COCLE_LABOR_2025.unemploymentPct} %)`); has(`(${COCLE_LABOR_2025.panamaUnemploymentPct} %)`);
    has(`${COCLE_LABOR_2025.informalityPct} % frente a ${COCLE_LABOR_2025.panamaInformalityPct} %`);
    has(`${Math.round(COCLE_LABOR_2025.medianWageEmployees)} balboas`); has(`${Math.round(COCLE_LABOR_2025.medianWageEmployees / COCLE_LABOR_2025.panamaMedianWageEmployees * 100)} % de la nacional`);
    const b = RESTO_URBANO_BASKET;
    has(`${fix((b.restoUrbano.at(-1)! / b.restoUrbano[0]! - 1) * 100)} % en un año, hasta ${b.restoUrbano.at(-1)!.toFixed(2)}`);
    has(`(${fix((b.panamaSanMiguelito.at(-1)! / b.panamaSanMiguelito[0]! - 1) * 100)} %)`);
  });
  it('vivienda y servicios', () => {
    has(`${Math.round(PENONOME_CORREGIMIENTOS[0]!.pop2023 / PENONOME_CORREGIMIENTOS[0]!.area)} habitantes por kilómetro cuadrado`);
    const dense = PENONOME_CORREGIMIENTOS.filter(c => !c.name.includes('cabecera') && c.pop2023 / c.area > 100).map(c => c.name).sort();
    expect(dense).toEqual(['Cañaveral', 'General Victoriano Lorenzo', 'Pajonal']);
    has(`frente a ${Math.round(pen.pop2023 / pen.area)} del conjunto`);
    has(`con ${fix(pen.pop2023 / pen.dwellings)} personas por vivienda`);
    for (const k of ['noWater', 'dirtFloor', 'noPower', 'firewood', 'noInternet'] as const) has(pen[k].toLocaleString('en-US'));
    has(`el ${Math.round(pen.noWater / COCLE_CENSUS_TOTAL.noWater * 100)} % de las viviendas de Coclé sin agua potable`);
    has(`el ${Math.round(pen.dirtFloor / COCLE_CENSUS_TOTAL.dirtFloor * 100)} % de las que tienen piso de tierra`);
  });
  it('proyecciones', () => {
    const s = runScenarios(2024, est.central, pen.pop2024, PENONOME.scenarios, [2030, 2035]);
    const base = s.find(x => x.key === 'base')!;
    expect(Math.round(base.gdp[2030]! / 10) * 10).toBe(1420); has('1,420 millones en 2030');
    expect(Math.round(base.gdp[2035]! / 10) * 10).toBe(1740); has('1,740 millones en 2035');
    expect(Math.round(base.pop[2035]! / 1000)).toBe(132); has('132,000 habitantes');
    const lo = project(est.low, PENONOME.scenarios[0]!.gdpRate, 2024, 2035), hi = project(est.high, PENONOME.scenarios[2]!.gdpRate, 2024, 2035);
    const nominal = (COCLE_GDP.current.at(-1)! / COCLE_GDP.current.at(-2)! - 1) * 100, real = (COCLE_GDP.volume.at(-1)! / COCLE_GDP.volume.at(-2)! - 1) * 100;
    has(`creció ${fix(nominal)} % a precios corrientes, pero ${real.toFixed(2)} % en términos reales`);
    has(`crecería un ${fix(((1 + PENONOME.scenarios[1]!.gdpRate) / (1 + PENONOME.scenarios[1]!.popRate) - 1) * 100)} % real al año`);
    expect(Math.round(lo / 10) * 10).toBe(1190); expect(Math.round(hi / 100) * 100).toBe(2300); has('de unos 1,190 a 2,300 millones');
  });
});

describe('publicación de las regiones', () => {
  it('cada región publicada tiene página, política sin publicidad, fotos con licencia y metadatos SEO válidos', () => {
    expect(PUBLISHED_REGIONS.map(r => r.key)).toEqual(['penonome']);
    const pages = readdirSync('src/pages/economia/regiones').filter(f => f !== 'index.astro').map(f => f.replace('.astro', ''));
    expect(pages.sort()).toEqual(PUBLISHED_REGIONS.map(r => r.key).sort());
    for (const path of ['/economia/regiones/', ...PUBLISHED_REGIONS.map(r => regionPath(r.key))]) expect(AD_POLICY[path]?.tier, path).not.toBe('stage1');
    for (const r of REGIONS) {
      expect(r.seo.length).toBeLessThanOrEqual(60);
      expect(r.desc.length).toBeGreaterThanOrEqual(110); expect(r.desc.length).toBeLessThanOrEqual(160);
      for (const p of Object.values(r.photos)) {
        const photo = ECON_PHOTOS[p.key]!;
        expect(photo, p.key).toBeTruthy(); expect(photo.ai, p.key).toBeUndefined(); expect(p.alt.length).toBeGreaterThan(20);
        for (const w of [800, 1200]) for (const ext of ['avif', 'webp']) expect(existsSync(`public/economia/fotos/${p.key}-${w}.${ext}`)).toBe(true);
      }
      for (const [slug] of r.related) expect(existsSync(`src/pages/economia/${slug}.astro`), slug).toBe(true);
    }
  });
  it('cada fuente declara cómo se consultó y las periodísticas no se presentan como oficiales', () => {
    expect(new Set(REGION_SOURCES.map(s => s.id)).size).toBe(REGION_SOURCES.length);
    for (const s of REGION_SOURCES) {
      expect(s.consulted).toMatch(/^(Leído directamente|Consulta asistida)/);
      expect(s.url).toMatch(/^https:\/\//);
      if (s.kind === 'periodistica') expect(s.consulted, s.id).toMatch(/^Consulta asistida/);
    }
    expect(text).toMatch(/Según la prensa/);
    expect(text).toMatch(/cifras periodísticas/);
  });
  it('el archivo de fuentes originales está completo e íntegro', () => {
    const dir = 'docs/cp-reg-001/fuentes';
    const sums = readFileSync(`${dir}/SHA256SUMS`, 'utf8').trim().split('\n').map(l => l.split(/\s+/));
    expect(sums.length).toBeGreaterThanOrEqual(12);
    for (const [hash, file] of sums) expect(createHash('sha256').update(readFileSync(`${dir}/${file}`)).digest('hex'), file).toBe(hash);
    expect(readdirSync(dir).filter(f => f.endsWith('.pdf')).sort()).toEqual(sums.map(s => s[1]).sort());
  });
});
