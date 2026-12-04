/** Análisis de los archivos de src/content/economia (sin dependencias de Vite, para usarlo también en las pruebas e2e). */
export interface EconArticleMeta {
  slug: string; cat: string; short: string; q: string; title: string; seo: string; lede: string;
  reviewed?: string; desc: string; read: number; asof: string; photo: string | null; alt?: string; nophoto?: string; figs: [string, string][]; tools: [string, string][];
}
export interface EconArticle extends EconArticleMeta { n: number; path: string; body: string; method: string }

export function parseEconArticle(raw: string): Omit<EconArticle, 'n' | 'path'> {
  const m = raw.match(/^\s*<!--META([\s\S]*?)-->/);
  if (!m) throw new Error('Falta la cabecera META');
  const meta = JSON.parse(m[1]!) as EconArticleMeta;
  const rest = raw.slice(m[0].length);
  const [body, method = ''] = rest.split('<!--METHOD-->');
  return { ...meta, body: body!.trim(), method: method.trim() };
}
