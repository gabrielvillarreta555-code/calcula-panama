/**
 * Carga las investigaciones de src/content/economia/*.html. Cada archivo empieza con `<!--META {json} -->`,
 * sigue con el cuerpo del artículo y separa la metodología con `<!--METHOD-->`.
 */
import { ECON_CATEGORIES } from '../data/economia';

import { parseEconArticle, type EconArticle } from './economia-parse';
export { parseEconArticle, type EconArticle, type EconArticleMeta } from './economia-parse';

const files = import.meta.glob('../content/economia/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const ECON_ARTICLES: EconArticle[] = Object.keys(files).sort().map((file, i) => {
  const a = parseEconArticle(files[file]!);
  return { ...a, n: i + 1, path: `/economia/${a.slug}/` };
});

export const econArticle = (slug: string) => {
  const a = ECON_ARTICLES.find(x => x.slug === slug);
  if (!a) throw new Error(`Investigación desconocida: ${slug}`);
  return a;
};
export const econCategory = (key: string) => ECON_CATEGORIES.find(c => c.key === key)!;
export const econCategoryPath = (key: string) => `/economia/tema/${econCategory(key).slug}/`;
export const econByCategory = (key: string) => ECON_ARTICLES.filter(a => a.cat === key);

/** Hasta tres investigaciones relacionadas: primero las de la misma categoría, luego las siguientes de la colección. */
export function econRelated(slug: string, max = 3): EconArticle[] {
  const a = econArticle(slug);
  const same = ECON_ARTICLES.filter(x => x.cat === a.cat && x.slug !== slug);
  const rest = [...ECON_ARTICLES.slice(a.n), ...ECON_ARTICLES.slice(0, a.n - 1)].filter(x => x.cat !== a.cat);
  return [...same, ...rest].slice(0, max);
}
