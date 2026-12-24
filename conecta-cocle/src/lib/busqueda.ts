/** Entrada del índice de búsqueda que se envía al navegador. */
export interface EntradaIndice {
  slug: string;
  nombre: string;
  categoria: string;
  categoriaNombre: string;
  sector: string;
  sectorNombre: string;
  productos: string[];
  referencia?: string;
}

/** Minúsculas, sin tildes ni diéresis, con ñ → n, espacios simples. «Cañaveral» y «canaveral» coinciden. */
export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Puntuación de una entrada para una consulta; 0 = no coincide. Todas las palabras deben aparecer. */
export function puntuar(e: EntradaIndice, consulta: string): number {
  const q = normalizar(consulta);
  if (!q) return 1;
  const palabras = q.split(' ');
  const nombre = normalizar(e.nombre);
  const productos = normalizar(e.productos.join(' '));
  const resto = normalizar(`${e.categoriaNombre} ${e.sectorNombre} ${e.referencia ?? ''}`);
  let total = 0;
  for (const p of palabras) {
    let mejor = 0;
    if (nombre.split(' ').some(w => w.startsWith(p))) mejor = 5;
    else if (nombre.includes(p)) mejor = 4;
    else if (productos.split(' ').some(w => w.startsWith(p))) mejor = 3;
    else if (productos.includes(p)) mejor = 2;
    else if (resto.includes(p)) mejor = 1;
    if (mejor === 0) return 0;
    total += mejor;
  }
  return total;
}

export interface Filtros { q?: string; categoria?: string; sector?: string }

/** Filtra y ordena (mejor coincidencia primero; empate por nombre). */
export function buscar(indice: EntradaIndice[], f: Filtros): EntradaIndice[] {
  return indice
    .filter(e => !f.categoria || e.categoria === f.categoria)
    .filter(e => !f.sector || e.sector === f.sector)
    .map(e => ({ e, s: puntuar(e, f.q ?? '') }))
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s || a.e.nombre.localeCompare(b.e.nombre, 'es'))
    .map(x => x.e);
}
