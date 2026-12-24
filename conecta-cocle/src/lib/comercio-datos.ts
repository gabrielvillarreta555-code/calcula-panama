import catalogoJson from '../data/comercio/catalogo.json';
import rubrosJson from '../data/comercio/rubros.json';
import lugaresProd from '../data/comercio/produccion/lugares.json';
import estProd from '../data/comercio/produccion/establecimientos.json';
import ofertasProd from '../data/comercio/produccion/ofertas.json';
import fuentesProd from '../data/comercio/produccion/fuentes.json';
import lugaresPrueba from '../data/comercio/prueba/lugares.json';
import estPrueba from '../data/comercio/prueba/establecimientos.json';
import ofertasPrueba from '../data/comercio/prueba/ofertas.json';
import fuentesPrueba from '../data/comercio/prueba/fuentes.json';
import publicoProd from '../data/comercio/produccion/publico.json';
import publicoPrueba from '../data/comercio/prueba/publico.json';
import mapeoOsmJson from '../data/comercio/mapeo-osm.json';
import { ES_PRUEBA, FECHA_COMPILACION, negocios, sectores, sectorPorSlug, categoriaPorSlug, type Negocio } from './datos.ts';
import { evidenciaVigente, planPublicacion, rutaProducto, EVIDENCIAS, VENTAS, DISPONIBILIDADES } from './comercio.mjs';
import { enlaceMaps } from './enlaces.ts';
import { normalizar, raiz, type Indice, type OfertaIndice, type ProductoIndice, type Evidencia, type FichaPublicaIndice, type PrecioOficialIndice } from './motor.ts';
import { auditarFichas } from './auditoria.mjs';
import { NATURALEZAS_PRECIO, horarioEnPalabras, precioVisible, fichaVieja, LICENCIA_OSM } from './publico.mjs';

export interface Producto { id: string; slug: string; nombre: string; tipo: 'producto' | 'servicio'; rubro: string; sinonimos: string[]; etiquetas: string[]; descripcion?: string }
export interface Rubro { slug: string; nombre: string }
export interface Fuente { id: string; tipo: string; descripcion: string; fecha: string; url?: string; condiciones?: string }
export interface Ubicacion { lugar?: string; planta?: string; pasillo?: string; local?: string; referencias?: string; indicaciones?: string; lat?: number; lng?: number; mapsUrl?: string; fuente?: string }
export interface Lugar { id: string; slug: string; nombre: string; tipo: string; sector: string; referencias?: string; indicaciones?: string; plantas?: string[]; ubicacion?: { lat?: number; lng?: number; mapsUrl?: string }; horario?: string; fuentes: string[]; actualizado: string }
export interface Referencia { id: string; slug: string; nombre: string; tipo: string; categoria: string; sector: string; ubicacion: Ubicacion; horario?: { texto: string; fuente: string }; presencia?: { web?: boolean; redes?: boolean; maps?: boolean }; descripcion?: string; actualizado: string; fuentes: string[] }
export interface Oferta { id: string; producto: string; establecimiento: string; venta: 'detal' | 'mayor' | 'ambos'; unidad: string; precio?: { monto: number; nota?: string }; minimo?: { cantidad: number; unidad: string; nota?: string }; disponibilidad: string; comprobado: string; evidencia: string; fuentes: string[]; nota?: string }

/** Un establecimiento, registrado en Conecta Coclé o solo referenciado por nuestra investigación. */
export type Establecimiento =
  | { relacion: 'registrado'; id: string; slug: string; nombre: string; categoria: string; sector: string; negocio: Negocio }
  | { relacion: 'referencia'; id: string; slug: string; nombre: string; categoria: string; sector: string; ref: Referencia };

export const catalogo = catalogoJson as Producto[];
export const rubros = rubrosJson as Rubro[];
export const lugares = (ES_PRUEBA ? lugaresPrueba : lugaresProd) as Lugar[];
export const referencias = (ES_PRUEBA ? estPrueba : estProd) as Referencia[];
export const ofertas = (ES_PRUEBA ? ofertasPrueba : ofertasProd) as Oferta[];
export const fuentes = (ES_PRUEBA ? fuentesPrueba : fuentesProd) as Fuente[];

// Datos públicos 0.4: fichas de OpenStreetMap (sin verificar) y precios oficiales de referencia.
export interface FuentePublica { id: string; tipo: string; descripcion: string; fecha: string; url: string; licencia: string; credito: string }
export interface FichaPublica { id: string; slug: string; nombre: string; etiqueta: string; categoria: string; sector?: string; ubicacion: { lat: number; lng: number }; direccion?: string; horario?: string; web?: string; osm: { tipo: string; id: number }; fuente: string; actualizado: string; reemplazadaPor?: string }
export interface PrecioOficial { id: string; producto: string; descripcion: string; monto: number; unidad: string; naturaleza: string; ambito: string; periodo: string; fuente: { organismo: string; titulo: string; url: string; ubicacion?: string; consultado: string }; revisado?: string }
export interface ReglaOsm { etiqueta: string; clase: string; categoria: string; productos: string[] }
const publico = (ES_PRUEBA ? publicoPrueba : publicoProd) as { fuentes: FuentePublica[]; fichas: FichaPublica[]; precios: PrecioOficial[]; retiradas?: string[] };
export const mapeoOsm = mapeoOsmJson as ReglaOsm[];
export const reglaPorEtiqueta = new Map(mapeoOsm.map(r => [r.etiqueta, r]));
export const fuentesPublicas = publico.fuentes;
export const fuentePublicaPorId = new Map(fuentesPublicas.map(f => [f.id, f]));
/** Las fichas que un negocio ya reclamó no se muestran: su ficha registrada las reemplaza. */
const retiradas = new Set(publico.retiradas ?? []);
export const fichasPublicas = publico.fichas.filter(f => !f.reemplazadaPor && !retiradas.has(f.id));
/** Auditoría de las fichas (24 dic 2026): las que no aportan información útil siguen visibles, pero sin indexar. */
export const auditoriaFichas = auditarFichas(fichasPublicas, reglaPorEtiqueta, sectores) as Map<string, { problemas: { tipo: string; detalle: string }[]; indexar: boolean; duplicadoDe?: string }>;
export const fichaIndexable = (f: FichaPublica): boolean => auditoriaFichas.get(f.id)?.indexar ?? false;
export const preciosOficiales = publico.precios.filter(p => precioVisible(p, ES_PRUEBA ? 'prueba' : 'produccion'));
export const licenciaOsm = LICENCIA_OSM;
export const etiquetaNaturaleza = (n: string): string => (NATURALEZAS_PRECIO as Record<string, string>)[n] ?? n;
export const fichaEsVieja = (f: FichaPublica): boolean => fichaVieja(f, FECHA_COMPILACION);
export const horarioPublico = (f: FichaPublica): string | undefined => (f.horario ? horarioEnPalabras(f.horario) : undefined);
export const mapaPublico = (f: FichaPublica): string => enlaceMaps({ lat: f.ubicacion.lat, lng: f.ubicacion.lng })!;
/** Título corto y único de cada ficha pública: nombre, tipo y, si se repite, su dirección o referencia. */
const recortar = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);
const titulosBase = new Map<string, number>();
const baseTitulo = (f: FichaPublica) => `${recortar(f.nombre, 34)} · ${reglaPorEtiqueta.get(f.etiqueta)?.clase ?? ''}`;
for (const f of fichasPublicas) titulosBase.set(baseTitulo(f), (titulosBase.get(baseTitulo(f)) ?? 0) + 1);
export function tituloFicha(f: FichaPublica): string {
  // Con « · Conecta Coclé» el título completo queda en 70 caracteres o menos.
  const repetido = (titulosBase.get(baseTitulo(f)) ?? 0) > 1;
  return repetido ? `${recortar(baseTitulo(f), 34)} (${f.osm.tipo[0]}${f.osm.id})` : recortar(baseTitulo(f), 48);
}
export const enlaceOsm = (f: FichaPublica): string => `https://www.openstreetmap.org/${f.osm.tipo}/${f.osm.id}`;
export const dondePublico = (f: FichaPublica): string | undefined => [f.direccion, f.sector ? sectorPorSlug.get(f.sector)?.nombre : undefined].filter(Boolean).join(' · ') || undefined;
export function precioOficialTexto(p: PrecioOficial): string {
  return `$${p.monto.toFixed(2)} por ${p.unidad}`;
}
export function preciosOficialesDe(productoId: string): PrecioOficial[] {
  return preciosOficiales.filter(p => p.producto === productoId);
}

export const fuentePorId = new Map(fuentes.map(f => [f.id, f]));
export const lugarPorId = new Map(lugares.map(l => [l.id, l]));
export const productoPorId = new Map(catalogo.map(p => [p.id, p]));
export const rubroPorSlug = new Map(rubros.map(r => [r.slug, r]));

export const establecimientos: Establecimiento[] = [
  ...negocios.map(n => ({ relacion: 'registrado' as const, id: n.id, slug: n.slug, nombre: n.nombre, categoria: n.categoria, sector: n.sector, negocio: n })),
  ...referencias.map(r => ({ relacion: 'referencia' as const, id: r.id, slug: r.slug, nombre: r.nombre, categoria: r.categoria, sector: r.sector, ref: r }))
];
export const establecimientoPorId = new Map(establecimientos.map(e => [e.id, e]));

export const plan = planPublicacion({ catalogo, ofertas, lugares, establecimientos: referencias }, FECHA_COMPILACION);

export const etiquetaEvidencia = (e: string): string => (EVIDENCIAS as Record<string, { etiqueta: string }>)[e]?.etiqueta ?? e;
export const etiquetaVenta = (v: string): string => (VENTAS as Record<string, string>)[v] ?? v;
export const etiquetaDisponibilidad = (d: string): string => (DISPONIBILIDADES as Record<string, string>)[d] ?? d;
export const evidenciaHoy = (o: Oferta): Evidencia => evidenciaVigente(o, FECHA_COMPILACION) as Evidencia;

/** Plural sencillo de una unidad: «quintal» → «quintales», «caja» → «cajas». */
export function pluralUnidad(unidad: string, cantidad: number): string {
  if (cantidad === 1 || unidad.endsWith('s')) return unidad;
  if (unidad === 'pie tablar') return 'pies tablares';
  return /[aeiou]$/.test(unidad) ? `${unidad}s` : `${unidad}es`;
}

export function precioTexto(o: { precio?: { monto: number }; unidad: string }): string | null {
  if (!o.precio) return null;
  const monto = o.precio.monto.toFixed(2);
  return o.unidad === 'servicio' ? `$${monto}` : `$${monto} por ${o.unidad}`;
}

/** «Mercado Ejemplo · Planta alta · Pasillo 2 · Puesto 14 · Frente a la escalera». Solo lo que hay: no se completa nada. */
export function dondeTexto(e: Establecimiento): string {
  if (e.relacion === 'registrado') {
    const n = e.negocio;
    return [n.referencia, sectorPorSlug.get(n.sector)?.nombre].filter(Boolean).join(' · ');
  }
  const u = e.ref.ubicacion;
  const lugar = u.lugar ? lugarPorId.get(u.lugar) : undefined;
  return [lugar?.nombre, u.planta, u.pasillo, u.local, u.referencias, sectorPorSlug.get(e.sector)?.nombre].filter(Boolean).join(' · ');
}

export function comoLlegar(e: Establecimiento): string | undefined {
  if (e.relacion === 'registrado') return undefined;
  const lugar = e.ref.ubicacion.lugar ? lugarPorId.get(e.ref.ubicacion.lugar) : undefined;
  return [lugar?.indicaciones, e.ref.ubicacion.indicaciones].filter(Boolean).join(' ') || undefined;
}

export function mapaDe(e: Establecimiento): string | null {
  if (e.relacion === 'registrado') return e.negocio.ubicacion ? enlaceMaps(e.negocio.ubicacion) : null;
  const u = e.ref.ubicacion;
  if (typeof u.lat === 'number' || u.mapsUrl) return enlaceMaps(u);
  const lugar = u.lugar ? lugarPorId.get(u.lugar) : undefined;
  return lugar?.ubicacion ? enlaceMaps(lugar.ubicacion) : null;
}

export function horarioDe(e: Establecimiento): string | undefined {
  if (e.relacion === 'registrado') return e.negocio.horario?.map(h => `${h.dias}: ${h.horas}`).join(' · ');
  return e.ref.horario?.texto;
}

/** Ofertas de un producto (las pendientes también se muestran, con su estado, pero al final). */
export function ofertasDe(productoId: string): Oferta[] {
  return ofertas.filter(o => o.producto === productoId);
}
export function ofertasEn(establecimientoId: string): Oferta[] {
  return ofertas.filter(o => o.establecimiento === establecimientoId);
}

export function minimoTexto(o: Oferta): string | undefined {
  if (!o.minimo) return undefined;
  return `${o.minimo.cantidad} ${pluralUnidad(o.minimo.unidad, o.minimo.cantidad)}${o.minimo.nota ? ` (${o.minimo.nota})` : ''}`;
}

export function ofertaIndice(o: Oferta): OfertaIndice {
  const e = establecimientoPorId.get(o.establecimiento)!;
  const lugar = e.relacion === 'referencia' && e.ref.ubicacion.lugar ? lugarPorId.get(e.ref.ubicacion.lugar) : undefined;
  const mapa = mapaDe(e);
  const llegar = comoLlegar(e);
  const horario = horarioDe(e);
  const minimo = minimoTexto(o);
  return {
    id: o.id,
    est: e.slug,
    estNombre: e.nombre,
    relacion: e.relacion,
    sector: e.sector,
    sectorNombre: sectorPorSlug.get(e.sector)?.nombre ?? e.sector,
    ...(lugar ? { lugar: lugar.slug, lugarNombre: lugar.nombre, lugarTipo: lugar.tipo } : {}),
    donde: dondeTexto(e),
    ...(llegar ? { comoLlegar: llegar } : {}),
    ...(mapa ? { mapa } : {}),
    ...(horario ? { horario } : {}),
    venta: o.venta,
    unidad: o.unidad,
    ...(o.precio ? { precio: o.precio.monto } : {}),
    ...(o.precio?.nota ? { precioNota: o.precio.nota } : {}),
    ...(minimo ? { minimo } : {}),
    disponibilidad: o.disponibilidad,
    comprobado: o.comprobado,
    evidencia: evidenciaHoy(o),
    fuentes: o.fuentes.map(id => fuentePorId.get(id)?.descripcion ?? id)
  };
}

/** Índice que viaja al navegador para el buscador por necesidades. */
export function indiceComercial(): Indice {
  const productos: ProductoIndice[] = catalogo.map(p => {
    const rubro = rubroPorSlug.get(p.rubro)!;
    const terminos = [p.nombre, ...p.sinonimos, rubro.nombre, ...p.etiquetas].map(t => normalizar(t).split(' ').map(raiz).join(' '));
    const pub = plan.productos.get(p.id);
    return {
      id: p.id, slug: p.slug, nombre: p.nombre, tipo: p.tipo, rubro: p.rubro, rubroNombre: rubro.nombre,
      terminos: [...new Set(terminos)], etiquetas: p.etiquetas.map(normalizar),
      ...(pub?.generar ? { ruta: rutaProducto(p) } : {}),
      ofertas: ofertasDe(p.id).map(ofertaIndice)
    };
  });
  const precios: PrecioOficialIndice[] = preciosOficiales.map(p => ({
    producto: p.producto, texto: precioOficialTexto(p), descripcion: p.descripcion, naturaleza: etiquetaNaturaleza(p.naturaleza),
    ambito: p.ambito, periodo: p.periodo, organismo: p.fuente.organismo, url: p.fuente.url
  }));
  return {
    productos,
    establecimientos: establecimientos.map(e => ({ slug: e.slug, nombre: e.nombre, sector: e.sector, categoria: categoriaPorSlug.get(e.categoria)?.nombre ?? e.categoria, relacion: e.relacion })),
    sectores: sectores.map(s => ({ slug: s.slug, nombre: s.nombre })),
    // Los lugares públicos (cientos) viajan aparte, en datos/indice-publico.json, para que la portada cargue rápido.
    publicos: [],
    precios
  };
}

/** Lugares de datos públicos para el buscador: se descargan después de cargar la portada. */
export function indicePublico(): Pick<Indice, 'publicos' | 'establecimientos'> {
  const publicos: FichaPublicaIndice[] = fichasPublicas.map(f => {
    const regla = reglaPorEtiqueta.get(f.etiqueta)!;
    const donde = dondePublico(f);
    const horario = horarioPublico(f);
    return {
      slug: f.slug, nombre: f.nombre, clase: regla.clase, productos: regla.productos,
      ...(f.sector ? { sector: f.sector, sectorNombre: sectorPorSlug.get(f.sector)?.nombre ?? f.sector } : {}),
      ...(donde ? { donde } : {}),
      mapa: mapaPublico(f),
      ...(horario ? { horario } : {}),
      actualizado: f.actualizado
    };
  });
  return {
    publicos,
    establecimientos: fichasPublicas.map(f => ({ slug: f.slug, nombre: f.nombre, ...(f.sector ? { sector: f.sector } : {}), categoria: reglaPorEtiqueta.get(f.etiqueta)!.clase, relacion: 'publico' as const, ruta: `lugares/${f.slug}/` }))
  };
}
