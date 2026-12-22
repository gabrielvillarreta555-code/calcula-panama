/**
 * Materiales para una pared de bloques (BLS-CP-EXP-001, página 8b). Motor puro, sin DOM.
 * Cantidades por metro cuadrado de la Contraloría General de la República, «Base de Costos Directos – Obra Gris»
 * V10.4 (actualizada al 25 de enero de 2023; la V5 de 2021 da las mismas cifras):
 * - Pared de bloque de 4" o de 6" sin refuerzo: 12 bloques, 0.22 saco de cemento y 0.66 pie³ de arena por m².
 * - Repello (hasta 6 m de alto): 0.22 saco de cemento y 0.66 pie³ de arena por m² de cara repellada.
 * Son cantidades netas, sin desperdicio: el desperdicio lo elige quien calcula.
 */
import { bounded } from './calculations';

export const OBRA_GRIS = { blocksPerM2: 12, wallCementBags: 0.22, wallSandFt3: 0.66, plasterCementBags: 0.22, plasterSandFt3: 0.66 } as const;
/** Pie cúbico internacional en metros cúbicos (0.3048³). */
export const FT3_TO_M3 = 0.028316846592;

export interface WallInput { length: number; height: number; openings: number; faces: number; waste: number }

export function wallMaterials({ length, height, openings, faces, waste }: WallInput) {
  bounded(length, 'Largo de la pared', 0.1, 1000); bounded(height, 'Alto de la pared', 0.1, 20);
  bounded(openings, 'Puertas y ventanas', 0, 20000); bounded(waste, 'Desperdicio', 0, 50);
  if (![0, 1, 2].includes(faces)) throw new Error('Caras repelladas: elige 0, 1 o 2.');
  const gross = length * height;
  if (openings >= gross) throw new Error('Puertas y ventanas: el área a descontar debe ser menor que la pared.');
  const area = gross - openings;
  const f = 1 + waste / 100;
  const blocks = Math.ceil(area * OBRA_GRIS.blocksPerM2 * f - 1e-9);
  const wallCement = area * OBRA_GRIS.wallCementBags * f;
  const plasterCement = area * faces * OBRA_GRIS.plasterCementBags * f;
  const wallSand = area * OBRA_GRIS.wallSandFt3 * f;
  const plasterSand = area * faces * OBRA_GRIS.plasterSandFt3 * f;
  const cement = wallCement + plasterCement, sandFt3 = wallSand + plasterSand;
  return {
    area, blocks, wallCement, plasterCement, cement, cementBags: Math.ceil(cement - 1e-9),
    wallSand, plasterSand, sandFt3, sandM3: sandFt3 * FT3_TO_M3
  };
}
