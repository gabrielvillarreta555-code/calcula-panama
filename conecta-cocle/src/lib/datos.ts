import categoriasJson from '../data/categorias.json';
import sectoresJson from '../data/sectores.json';
import negociosProduccion from '../data/negocios.json';
import negociosPrueba from '../data/negocios-prueba.json';
import type { EntradaIndice } from './busqueda.ts';

export interface Categoria { slug: string; nombre: string; schema: string; icono: string }
export interface Sector { slug: string; nombre: string; tipo: string }
export interface Negocio {
  id: string;
  slug: string;
  nombre: string;
  categoria: string;
  sector: string;
  referencia?: string;
  descripcion?: string;
  productos: string[];
  horario?: { dias: string; horas: string }[];
  pagos?: string[];
  entregas?: string | null;
  contacto?: { whatsapp?: string; telefono?: string };
  ubicacion?: { lat?: number; lng?: number; mapsUrl?: string };
  fotos?: string[];
  actualizado: string;
  confirmacion?: { fecha: string; medio: string } | null;
  autorizacion: { referencia: string; fecha: string; campos: string[] };
  prueba?: boolean;
}

export const MODO = __MODO__;
export const ES_PRUEBA = MODO === 'prueba';
export const FECHA_COMPILACION = __FECHA_COMPILACION__;

export const categorias: Categoria[] = categoriasJson;
export const sectores: Sector[] = sectoresJson.sectores;
export const negocios: Negocio[] = ((ES_PRUEBA ? negociosPrueba : negociosProduccion) as Negocio[])
  .slice()
  .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));

export const categoriaPorSlug = new Map(categorias.map(c => [c.slug, c]));
export const sectorPorSlug = new Map(sectores.map(s => [s.slug, s]));

export function categoriaDe(n: Negocio): Categoria { return categoriaPorSlug.get(n.categoria)!; }
export function sectorDe(n: Negocio): Sector { return sectorPorSlug.get(n.sector)!; }

export function indiceBusqueda(lista: Negocio[] = negocios): EntradaIndice[] {
  return lista.map(n => ({
    slug: n.slug,
    nombre: n.nombre,
    categoria: n.categoria,
    categoriaNombre: categoriaDe(n).nombre,
    sector: n.sector,
    sectorNombre: sectorDe(n).nombre,
    productos: n.productos,
    ...(n.referencia ? { referencia: n.referencia } : {})
  }));
}

/** Categorías y sectores que tienen al menos un negocio (para no generar páginas vacías indexables). */
export const categoriasConNegocios = categorias.filter(c => negocios.some(n => n.categoria === c.slug));
export const sectoresConNegocios = sectores.filter(s => negocios.some(n => n.sector === s.slug));
