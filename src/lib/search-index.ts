/**
 * Índice local de búsqueda (herramientas y guías). Lo comparten la cabecera Midnight Functional (FxHeader) y la
 * portada editorial (CP-DESIGN-006). Se genera al compilar y se filtra en el navegador: no hace peticiones.
 */
import { CALCULATORS, GUIDES } from '../data/site';
import { expansionTools, vehicleTools } from '../data/expansion-tools';
import { OVERTIME_TOOL } from '../data/launch';
import { ECON_ARTICLES } from './economia';
import { PUBLISHED_REGIONS, regionPath } from '../data/regiones';

import type { SearchEntry } from './search-match';
export { normalizeSearch, searchEntries, type SearchEntry } from './search-match';

export function searchIndex(href: (path: string) => string): SearchEntry[] {
  return [
    ...CALCULATORS.map(c => ({ t: c.label, p: c.path, c: 'Trabajo' })),
    // CP-TOOL-008: entra en el buscador solo cuando se autorice su publicación.
    ...(OVERTIME_TOOL.published ? [{ t: 'Calculadora de horas extras', p: OVERTIME_TOOL.path, c: 'Trabajo' }] : []),
    { t: 'Mi Quincena', p: '/finanzas/mi-quincena/', c: 'Finanzas' },
    { t: 'Calculadora de préstamos', p: '/finanzas/calculadora-prestamos/', c: 'Finanzas' },
    { t: 'Modo Pasillo', p: '/compras/modo-pasillo/', c: 'Compras' },
    ...expansionTools.map(t => ({ t: t.title, p: t.path, c: t.category })),
    ...vehicleTools.map(t => ({ t: t.title, p: t.path, c: t.category })),
    ...GUIDES.map(g => ({ t: g.title, p: g.path, c: 'Guía' })),
    // CP-ECON-002: investigaciones de la sección Economía.
    { t: 'Economía de Panamá: indicadores e investigaciones', p: '/economia/', c: 'Economía' },
    ...ECON_ARTICLES.map(a => ({ t: a.short, p: a.path, c: 'Economía' })),
    // CP-REG-001: observatorios económicos regionales publicados.
    ...(PUBLISHED_REGIONS.length ? [{ t: 'Economía regional: observatorios por distrito', p: '/economia/regiones/', c: 'Economía' }] : []),
    ...PUBLISHED_REGIONS.map(r => ({ t: `Economía de ${r.name}: producción, empleo y 2035`, p: regionPath(r.key), c: 'Economía' }))
  ].map(item => ({ ...item, p: href(item.p) }));
}
