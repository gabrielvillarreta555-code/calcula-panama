/**
 * CP-REG-001 · Datos oficiales de la provincia de Coclé y de sus seis distritos.
 * Base común para los observatorios regionales (Penonomé hoy; Aguadulce, Antón, Natá, Olá y La Pintada después).
 * Cada cifra se leyó directamente en el documento oficial citado en `src/data/regiones/sources.ts`.
 * Nada de este archivo es una estimación: las estimaciones se calculan en `src/lib/regiones.ts`.
 */

/** Indicadores censales por distrito (INEC, Censo de Población y Vivienda 2023). */
export interface DistrictCensus {
  key: string; name: string;
  /** km², Cuadro 10 */ area: number;
  /** Población censada 2000, 2010 y 2023, Cuadro 10 */ pop2000: number; pop2010: number; pop2023: number;
  /** Proyección al 1 de julio de 2024 (INEC, estimación oficial) */ pop2024: number;
  /** Viviendas particulares ocupadas, Cuadro 1 de viviendas */ dwellings: number;
  /** Población de 10 y más años ocupada y ocupada en actividades agropecuarias, Cuadro 1 de viviendas */ employed: number; employedAgro: number;
  /** Desocupados de 10 y más años, Cuadro 1 de viviendas */ unemployed: number;
  /** Mediana del ingreso mensual de la población ocupada de 10 y más años y del hogar (B/.), Cuadro 4 de Coclé */ medianIncomeWorker: number; medianIncomeHousehold: number;
  /** % de la población sin seguro social, Cuadro 4 de Coclé */ noSocialSecurityPct: number;
  /** Promedio de años aprobados, Cuadro 4 de Coclé */ schoolingYears: number;
  /** Viviendas: sin agua potable, con piso de tierra, sin luz eléctrica, sin acceso a internet, Cuadro 1 de viviendas */
  noWater: number; dirtFloor: number; noPower: number; noInternet: number;
  /** Viviendas sin servicio sanitario y que cocinan con leña, Cuadro 1 de viviendas */ noSanitation: number; firewood: number;
}

export const COCLE_DISTRICTS: DistrictCensus[] = [
  { key: 'aguadulce', name: 'Aguadulce', area: 470.0, pop2000: 39290, pop2010: 43360, pop2023: 49005, pop2024: 51897, dwellings: 15170, employed: 18878, employedAgro: 1201, unemployed: 1979, medianIncomeWorker: 646, medianIncomeHousehold: 830, noSocialSecurityPct: 35.6, schoolingYears: 10.1, noWater: 78, dirtFloor: 95, noPower: 71, noInternet: 4761, noSanitation: 119, firewood: 115 },
  { key: 'anton', name: 'Antón', area: 743.9, pop2000: 44039, pop2010: 54632, pop2023: 59194, pop2024: 62785, dwellings: 17381, employed: 21280, employedAgro: 3260, unemployed: 2772, medianIncomeWorker: 350, medianIncomeHousehold: 480, noSocialSecurityPct: 61.4, schoolingYears: 8.7, noWater: 340, dirtFloor: 641, noPower: 1254, noInternet: 7325, noSanitation: 774, firewood: 1636 },
  { key: 'la-pintada', name: 'La Pintada', area: 1031.3, pop2000: 23202, pop2010: 25639, pop2023: 29698, pop2024: 31525, dwellings: 8227, employed: 9956, employedAgro: 3625, unemployed: 738, medianIncomeWorker: 200, medianIncomeHousehold: 300, noSocialSecurityPct: 68.3, schoolingYears: 7.6, noWater: 438, dirtFloor: 653, noPower: 828, noInternet: 5257, noSanitation: 330, firewood: 1343 },
  { key: 'nata', name: 'Natá', area: 613.1, pop2000: 17811, pop2010: 18465, pop2023: 19741, pop2024: 20768, dwellings: 6068, employed: 6618, employedAgro: 1396, unemployed: 651, medianIncomeWorker: 500, medianIncomeHousehold: 540, noSocialSecurityPct: 43.9, schoolingYears: 8.5, noWater: 289, dirtFloor: 251, noPower: 519, noInternet: 3169, noSanitation: 192, firewood: 346 },
  { key: 'ola', name: 'Olá', area: 377.2, pop2000: 5671, pop2010: 5875, pop2023: 6300, pop2024: 6628, dwellings: 1991, employed: 2062, employedAgro: 1046, unemployed: 137, medianIncomeWorker: 250, medianIncomeHousehold: 300, noSocialSecurityPct: 62.7, schoolingYears: 6.8, noWater: 70, dirtFloor: 236, noPower: 563, noInternet: 1550, noSanitation: 65, firewood: 448 },
  { key: 'penonome', name: 'Penonomé', area: 1707.5, pop2000: 72448, pop2010: 85737, pop2023: 104326, pop2024: 111457, dwellings: 28547, employed: 44720, employedAgro: 12918, unemployed: 3026, medianIncomeWorker: 300, medianIncomeHousehold: 600, noSocialSecurityPct: 59.9, schoolingYears: 8.9, noWater: 1695, dirtFloor: 2642, noPower: 2195, noInternet: 11957, noSanitation: 734, firewood: 4493 }
];

/** Totales provinciales oficiales del mismo censo (sirven para comprobar la suma de los distritos). */
export const COCLE_CENSUS_TOTAL = {
  area: 4943.0, pop2000: 202461, pop2010: 233708, pop2023: 268264, pop2024: 285060, dwellings: 77384, employed: 103514, employedAgro: 23446, unemployed: 9303, noWater: 2910, dirtFloor: 4518, noPower: 5430, noInternet: 34019, noSanitation: 2214, firewood: 8381,
  medianIncomeWorker: 400, medianIncomeHousehold: 570, noSocialSecurityPct: 55.6, schoolingYears: 8.9
};

/** República (Censo 2023, Cuadro 10, y proyección 2024). */
export const PANAMA_CENSUS = { pop2000: 2839177, pop2010: 3405813, pop2023: 4064780, pop2024: 4548681 };

/** Corregimientos del distrito de Penonomé (Censo 2023, Cuadro 10): población y superficie en km². */
export const PENONOME_CORREGIMIENTOS: { name: string; pop2023: number; area: number; created2022?: boolean }[] = [
  { name: 'Penonomé (cabecera)', pop2023: 25836, area: 53.4 },
  { name: 'El Coco', pop2023: 11064, area: 148.3 },
  { name: 'Cañaveral', pop2023: 9324, area: 63.4 },
  { name: 'General Victoriano Lorenzo', pop2023: 8496, area: 79.1, created2022: true },
  { name: 'Pajonal', pop2023: 7678, area: 63.7 },
  { name: 'Toabré', pop2023: 7440, area: 193.6 },
  { name: 'Chiguirí Arriba', pop2023: 7185, area: 104.0 },
  { name: 'Coclé', pop2023: 5811, area: 115.4 },
  { name: 'Río Indio', pop2023: 4026, area: 214.0 },
  { name: 'Candelario Ovalle', pop2023: 3615, area: 99.0, created2022: true },
  { name: 'Río Grande', pop2023: 3505, area: 94.2 },
  { name: 'Las Minas', pop2023: 2662, area: 71.0, created2022: true },
  { name: 'Tulú', pop2023: 2241, area: 121.9 },
  { name: 'Boca de Tucué', pop2023: 2090, area: 103.4, created2022: true },
  { name: 'San Miguel', pop2023: 2038, area: 99.7, created2022: true },
  { name: 'Riecito', pop2023: 1315, area: 83.3, created2022: true }
];

/** Mediana del ingreso de la cabecera (Censo 2023, Cuadro 4 de Coclé): la ciudad frente al distrito. */
export const PENONOME_CABECERA_INCOME = { medianIncomeWorker: 700, medianIncomeHousehold: 1200, schoolingYears: 11.2, noSocialSecurityPct: 39.4 };

/**
 * PIB de Coclé (INEC, PIB provincial, año de referencia 2018; 2023 preliminar, 2024 estimado). Millones de balboas.
 * `current`: precios corrientes (Cuadro 19). `volume`: medidas de volumen encadenadas (Cuadros 1 y 3).
 */
export const COCLE_GDP = {
  years: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
  current: [2195.3, 2151.4, 1710.8, 2176.8, 2327.5, 2408.2, 2584.8],
  volume: [2195.3, 2121.8, 1692.6, 2113.2, 2227.3, 2267.5, 2413.7],
  perCapitaCurrent2024: 9407.2,
  shareOfPanama2024: 3.0
};
/** República, 2024 (E): PIB a precios corrientes, en volumen y per cápita corriente (INEC, mismo informe). */
export const PANAMA_GDP_2024 = { current: 86524.0, volume: 81219.6, perCapitaCurrent: 19186.9 };

/**
 * Valor agregado de Coclé por categoría de actividad, 2024 (E), medidas de volumen encadenadas, millones de balboas (INEC, Cuadro 3).
 * `kind` indica qué indicador del censo usa el modelo para repartir cada actividad entre distritos.
 */
export type SectorKind = 'agro' | 'energy' | 'other';
export const COCLE_SECTORS_2024: { key: string; label: string; value: number; kind: SectorKind }[] = [
  { key: 'A', label: 'Agropecuario y pesca', value: 278.2, kind: 'agro' },
  { key: 'B', label: 'Minas y canteras', value: 60.4, kind: 'other' },
  { key: 'C', label: 'Industria manufacturera', value: 306.7, kind: 'other' },
  { key: 'D_E', label: 'Electricidad, agua y saneamiento', value: 129.2, kind: 'energy' },
  { key: 'F', label: 'Construcción', value: 475.4, kind: 'other' },
  { key: 'G', label: 'Comercio', value: 138.2, kind: 'other' },
  { key: 'H', label: 'Transporte y almacenamiento', value: 77.3, kind: 'other' },
  { key: 'I', label: 'Hoteles y restaurantes', value: 76.7, kind: 'other' },
  { key: 'J', label: 'Información y comunicación', value: 118.2, kind: 'other' },
  { key: 'K', label: 'Finanzas y seguros', value: 62.7, kind: 'other' },
  { key: 'L_M_N', label: 'Inmobiliarias y servicios profesionales', value: 195.8, kind: 'other' },
  { key: 'P_Q_R_S_T', label: 'Enseñanza, salud, otros servicios y hogares', value: 36.8, kind: 'other' },
  { key: 'NM', label: 'Producción no de mercado (Estado)', value: 386.1, kind: 'other' }
];

/** Mercado laboral de Coclé (INEC, Encuesta de Mercado Laboral, septiembre de 2025). */
export const COCLE_LABOR_2025 = {
  unemploymentPct: 7.1, panamaUnemploymentPct: 10.4,
  informalityPct: 56.9, panamaInformalityPct: 47.1,
  medianWageEmployees: 658.0, panamaMedianWageEmployees: 755.8,
  employed: 133026
};

/**
 * Generación eólica (ASEP, Estadísticas del sector eléctrico 2025, Oferta, Cuadro 2). Las tres centrales eólicas del país
 * están en el distrito de Penonomé según los estudios de impacto ambiental del MiAmbiente (corregimientos de El Coco y Toabré).
 */
export const WIND_2025 = {
  plants: [
    { name: 'UEP Penonomé II', mw: 215.0, gwh: 413.30 },
    { name: 'Parque Eólico Toabré', mw: 66.0, gwh: 214.39 },
    { name: 'Nuevo Chagres (AES Panamá)', mw: 55.0, gwh: 87.78 }
  ],
  totalMw: 336.0, totalGwh: 715.47, shareCapacityPct: 6.56, shareGenerationPct: 5.27,
  nationalMw: 5120.19, nationalGwh: 13570.40
};

/** Costo calórico mensual de la canasta básica familiar de alimentos del «Resto Urbano», que incluye Penonomé (MEF). */
export const RESTO_URBANO_BASKET = {
  months: ['Ago 25', 'Sep', 'Oct', 'Nov', 'Dic', 'Ene 26', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago 26'],
  restoUrbano: [334.58, 332.84, 333.55, 336.00, 338.86, 339.57, 338.82, 341.81, 343.14, 346.09, 345.20, 346.34, 351.15],
  panamaSanMiguelito: [359.87, 358.64, 357.37, 358.27, 361.35, 363.52, 363.65, 365.88, 365.28, 367.00, 366.98, 368.24, 369.21],
  latest: 'agosto de 2026'
};
