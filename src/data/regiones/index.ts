/**
 * CP-REG-001 · Registro de observatorios regionales. Una región se publica (y entra en el sitemap, el buscador y el
 * índice /economia/regiones/) solo con `published: true`, y solo debe marcarse así cuando su página tiene datos
 * verificados, estimaciones explicadas y fuentes. Para añadir Aguadulce, Antón, Natá, Olá o La Pintada basta con crear
 * su archivo de región: los datos censales y el PIB provincial de Coclé ya están en `cocle.ts`.
 */
import type { Scenario } from '../../lib/regiones';
import { PENONOME } from './penonome';

export interface RegionPhoto { key: string; alt: string }
export interface RegionText { title: string; html: string }
export interface Region {
  key: string; name: string; province: string; published: boolean; asof: string;
  seo: string; desc: string; lede: string;
  /** Distrito en COCLE_DISTRICTS (u otro conjunto provincial cuando se añada). */
  district: string;
  /** El distrito concentra las centrales eléctricas de la provincia (cota superior del reparto de electricidad). */
  energyConcentrated: boolean;
  photos: { hero: RegionPhoto; commerce: RegionPhoto; growth: RegionPhoto; heritage: RegionPhoto };
  scenarios: Scenario[];
  /** Interpretación editorial de cada bloque (HTML de confianza escrito en el repositorio). */
  texts: Record<'importance' | 'production' | 'structure' | 'energy' | 'pocket' | 'urban' | 'infrastructure' | 'opportunities' | 'outlook' | 'limits', RegionText>;
  /** Investigaciones nacionales relacionadas que ya existen. */
  related: [string, string][];
}

export const REGIONS: Region[] = [PENONOME];
export const PUBLISHED_REGIONS = REGIONS.filter(r => r.published);
export const regionPath = (key: string) => `/economia/regiones/${key}/`;
export const regionByKey = (key: string) => {
  const r = REGIONS.find(x => x.key === key);
  if (!r) throw new Error(`Región desconocida: ${key}`);
  return r;
};
