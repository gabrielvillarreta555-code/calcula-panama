/** Búsqueda local sin datos: lo que importan los scripts del navegador (el índice se inyecta como JSON). */
export interface SearchEntry { t: string; p: string; c: string }

export const normalizeSearch = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Coincidencias de todas las palabras de la consulta, sin tildes ni mayúsculas. */
export function searchEntries(entries: readonly SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries.filter(e => { const n = normalizeSearch(`${e.t} ${e.c}`); return words.every(w => n.includes(w)); }).slice(0, limit);
}
