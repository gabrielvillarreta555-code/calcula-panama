// Modelo de datos comerciales de Conecta Coclé 0.3 (BLS-CC-003): catálogo de productos y servicios,
// lugares (mercados, plazas), establecimientos sin registro (referencias editoriales), ofertas
// (qué se consigue dónde) y fuentes. Reglas de validación y de publicación compartidas por
// astro.config.mjs, los scripts y las pruebas. JavaScript plano para que lo lea Node sin compilar.

export const TIPOS_FUENTE = ['visita', 'publicacion-establecimiento', 'propietario', 'comunidad', 'fuente-publica'];

/** Estados de evidencia de cada dato comercial (sección 6 de BLS-CC-003). «desactualizado» también se calcula por antigüedad. */
export const EVIDENCIAS = {
  'comprobado-presencial': { etiqueta: 'Comprobado en persona', peso: 5, fuentes: ['visita'] },
  'confirmado-propietario': { etiqueta: 'Confirmado por el propietario', peso: 4, fuentes: ['propietario'] },
  'publicado-establecimiento': { etiqueta: 'Publicado por el establecimiento', peso: 3, fuentes: ['publicacion-establecimiento'] },
  'comunidad-revisado': { etiqueta: 'Aporte de la comunidad, revisado', peso: 2, fuentes: ['comunidad'] },
  'pendiente': { etiqueta: 'Pendiente de comprobación', peso: 0, fuentes: TIPOS_FUENTE },
  'desactualizado': { etiqueta: 'Posiblemente desactualizado', peso: 0, fuentes: TIPOS_FUENTE }
};

export const VENTAS = { detal: 'Al detal', mayor: 'Al por mayor', ambos: 'Al detal y al por mayor' };
export const UNIDADES = ['unidad', 'libra', 'kilogramo', 'quintal', 'saco', 'paquete', 'caja', 'paca', 'docena', 'galón', 'litro', 'metro', 'pie tablar', 'servicio', 'hora', 'viaje'];
export const DISPONIBILIDADES = {
  confirmada: 'Existencia confirmada',
  habitual: 'Lo venden habitualmente',
  agotada: 'Agotado en la última visita',
  desconocida: 'Disponibilidad sin confirmar'
};
export const TIPOS_LUGAR = ['mercado', 'plaza', 'centro-comercial', 'edificio', 'terminal', 'feria'];
export const TIPOS_ESTABLECIMIENTO = ['tienda', 'puesto', 'taller', 'servicio-a-domicilio', 'galera', 'finca'];

/** Meses tras los cuales un dato comprobado se muestra como posiblemente desactualizado. */
export const MESES_VIGENCIA = 6;
/** Establecimientos distintos, con datos comprobados y vigentes, que necesita una página para indexarse (sección 11). */
export const MIN_ESTABLECIMIENTOS_INDEXAR = 2;

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAPS = /^https:\/\/(?:www\.google\.com\/maps\/|maps\.app\.goo\.gl\/|goo\.gl\/maps\/)/;
const PREFIJOS_PRUEBA = /^(?:cc-prueba|ep-|lp-|op-|fp-)/;
const HUELLA_FICTICIA = /\b(?:ejemplo|ficticio|ficticia|prueba)\b/i;

function fechaValida(t) {
  if (typeof t !== 'string' || !FECHA.test(t)) return false;
  const d = new Date(`${t}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === t;
}

export function mesesEntre(desde, hasta) {
  const [a1, m1, d1] = desde.split('-').map(Number);
  const [a2, m2, d2] = hasta.split('-').map(Number);
  let m = (a2 - a1) * 12 + (m2 - m1);
  if (d2 < d1) m -= 1;
  return m;
}

/** Estado que se muestra: el guardado, o «desactualizado» si ya pasó la vigencia. */
export function evidenciaVigente(oferta, hoy) {
  if (oferta.evidencia !== 'pendiente' && mesesEntre(oferta.comprobado, hoy) >= MESES_VIGENCIA) return 'desactualizado';
  return oferta.evidencia;
}

/** Una oferta aparece en las páginas por necesidad solo si está comprobada (no pendiente) y vigente. */
export function ofertaComprobada(oferta, hoy) {
  const e = evidenciaVigente(oferta, hoy);
  return e !== 'pendiente' && e !== 'desactualizado';
}

function permitidos(obj, campos, err) {
  for (const k of Object.keys(obj)) if (!campos.includes(k)) err(`campo no permitido «${k}».`);
}

function revisarUbicacion(u, err, { lugares, fuentes, exigirFuente }) {
  if (!u || typeof u !== 'object') { err('falta la ubicación.'); return; }
  permitidos(u, ['lugar', 'planta', 'pasillo', 'local', 'referencias', 'indicaciones', 'lat', 'lng', 'mapsUrl', 'fuente'], err);
  const tieneAlgo = ['lugar', 'referencias', 'lat', 'mapsUrl'].some(k => u[k] !== undefined);
  if (!tieneAlgo) err('la ubicación no dice nada (lugar, referencias, coordenadas o enlace de mapa).');
  if (exigirFuente && !fuentes.has(u.fuente)) err('la ubicación no tiene una fuente válida: no se publican ubicaciones sin fuente (no inventar).');
  if (u.lugar !== undefined) {
    const lugar = lugares.get(u.lugar);
    if (!lugar) err(`lugar desconocido «${u.lugar}».`);
    else if (u.planta !== undefined && Array.isArray(lugar.plantas) && !lugar.plantas.includes(u.planta)) err(`la planta «${u.planta}» no existe en ${lugar.nombre}.`);
  } else if (u.planta !== undefined || u.pasillo !== undefined) err('planta o pasillo sin lugar (edificio o mercado).');
  if ((u.lat === undefined) !== (u.lng === undefined)) err('coordenadas incompletas.');
  if (typeof u.lat === 'number' && (u.lat < 7.9 || u.lat > 9.1 || u.lng < -81 || u.lng > -79.9)) err('coordenadas fuera de Coclé.');
  if (u.mapsUrl !== undefined && !MAPS.test(u.mapsUrl)) err('el enlace de mapa debe ser de Google Maps (https).');
}

/**
 * Valida el conjunto comercial. Devuelve una lista de errores (vacía si todo está bien).
 * @param {{catalogo:any[], rubros:any[], lugares:any[], establecimientos:any[], ofertas:any[], fuentes:any[], negocios:any[], categorias:any[], sectores:any[]}} d
 * @param {{modo:'produccion'|'prueba', hoy?:string}} o
 */
export function validarComercio(d, o) {
  const errores = [];
  const hoy = o.hoy ?? new Date().toISOString().slice(0, 10);
  const prod = o.modo === 'produccion';
  const rubros = new Set(d.rubros.map(r => r.slug));
  const cats = new Set(d.categorias.map(c => c.slug));
  const secs = new Set(d.sectores.map(s => s.slug));

  const marcaPrueba = (x, err) => {
    if (prod) {
      if (x.prueba === true) err('es un dato de prueba y no puede salir en producción.');
      if (typeof x.id === 'string' && PREFIJOS_PRUEBA.test(x.id)) err('tiene un id de prueba en producción.');
      if (typeof x.nombre === 'string' && HUELLA_FICTICIA.test(x.nombre)) err('su nombre parece de prueba («ejemplo», «ficticio» o «prueba») y no puede salir en producción.');
      if (typeof x.descripcion === 'string' && HUELLA_FICTICIA.test(x.descripcion)) err('su descripción parece de prueba y no puede salir en producción.');
    } else if (x.prueba !== true) err('los datos de prueba deben llevar "prueba": true.');
  };

  // Catálogo (diccionario de productos y servicios: no contiene negocios, se usa en ambos modos)
  const productos = new Map();
  const slugsProd = new Set();
  d.catalogo.forEach((p, i) => {
    const err = m => errores.push(`Catálogo #${i + 1} («${p?.nombre ?? '?'}»): ${m}`);
    permitidos(p, ['id', 'slug', 'nombre', 'tipo', 'rubro', 'sinonimos', 'etiquetas', 'descripcion'], err);
    if (productos.has(p.id)) err('id repetido.'); else productos.set(p.id, p);
    if (!SLUG.test(p.slug ?? '') || slugsProd.has(p.slug)) err('slug inválido o repetido.'); else slugsProd.add(p.slug);
    if (!['producto', 'servicio'].includes(p.tipo)) err('tipo debe ser producto o servicio.');
    if (!rubros.has(p.rubro)) err(`rubro desconocido «${p.rubro}».`);
    if (!Array.isArray(p.sinonimos) || p.sinonimos.some(s => typeof s !== 'string' || !s.trim())) err('sinónimos inválidos.');
    if (!Array.isArray(p.etiquetas)) err('etiquetas debe ser una lista.');
  });

  // Fuentes
  const fuentes = new Map();
  d.fuentes.forEach((f, i) => {
    const err = m => errores.push(`Fuente #${i + 1} («${f?.id ?? '?'}»): ${m}`);
    permitidos(f, ['id', 'tipo', 'descripcion', 'fecha', 'url', 'condiciones', 'prueba'], err);
    if (typeof f.id !== 'string' || fuentes.has(f.id)) err('id ausente o repetido.'); else fuentes.set(f.id, f);
    if (!TIPOS_FUENTE.includes(f.tipo)) err(`tipo de fuente desconocido «${f.tipo}».`);
    if (typeof f.descripcion !== 'string' || f.descripcion.length < 5) err('falta descripción.');
    if (!fechaValida(f.fecha) || f.fecha > hoy) err('fecha inválida o futura.');
    if (f.url !== undefined && !/^https:\/\//.test(f.url)) err('la URL debe ser https.');
    marcaPrueba(f, err);
  });
  const fuentesOk = (lista, err) => {
    if (!Array.isArray(lista) || lista.length === 0) { err('no tiene fuentes.'); return []; }
    return lista.filter(id => { if (!fuentes.has(id)) { err(`fuente desconocida «${id}».`); return false; } return true; }).map(id => fuentes.get(id));
  };

  // Lugares
  const lugares = new Map();
  d.lugares.forEach((l, i) => {
    const err = m => errores.push(`Lugar #${i + 1} («${l?.nombre ?? '?'}»): ${m}`);
    permitidos(l, ['id', 'slug', 'nombre', 'tipo', 'sector', 'referencias', 'indicaciones', 'plantas', 'ubicacion', 'horario', 'fuentes', 'actualizado', 'prueba'], err);
    if (typeof l.id !== 'string' || lugares.has(l.id)) err('id ausente o repetido.'); else lugares.set(l.id, l);
    if (!SLUG.test(l.slug ?? '')) err('slug inválido.');
    if (!TIPOS_LUGAR.includes(l.tipo)) err(`tipo de lugar desconocido «${l.tipo}».`);
    if (!secs.has(l.sector)) err(`sector desconocido «${l.sector}».`);
    if (l.plantas !== undefined && (!Array.isArray(l.plantas) || l.plantas.length === 0)) err('plantas debe ser una lista.');
    if (l.ubicacion !== undefined) {
      const u = l.ubicacion;
      if (typeof u.lat === 'number' && (u.lat < 7.9 || u.lat > 9.1 || u.lng < -81 || u.lng > -79.9)) err('coordenadas fuera de Coclé.');
      if (u.mapsUrl !== undefined && !MAPS.test(u.mapsUrl)) err('el enlace de mapa debe ser de Google Maps.');
    }
    if (!fechaValida(l.actualizado) || l.actualizado > hoy) err('fecha de actualización inválida o futura.');
    fuentesOk(l.fuentes, err);
    marcaPrueba(l, err);
  });

  // Establecimientos: los registrados (negocios con autorización) y las referencias editoriales
  const establecimientos = new Map(d.negocios.map(n => [n.id, { ...n, relacion: 'registrado' }]));
  const slugsEst = new Set(d.negocios.map(n => n.slug));
  d.establecimientos.forEach((e, i) => {
    const err = m => errores.push(`Establecimiento #${i + 1} («${e?.nombre ?? '?'}»): ${m}`);
    // Sin teléfono, WhatsApp, correo ni nombres de personas: una referencia editorial no publica datos de contacto.
    permitidos(e, ['id', 'slug', 'nombre', 'tipo', 'categoria', 'sector', 'ubicacion', 'horario', 'presencia', 'descripcion', 'actualizado', 'fuentes', 'prueba'], err);
    if (typeof e.id !== 'string' || establecimientos.has(e.id)) err('id ausente o repetido.'); else establecimientos.set(e.id, { ...e, relacion: 'referencia' });
    if (!SLUG.test(e.slug ?? '') || slugsEst.has(e.slug)) err('slug inválido o repetido con otro establecimiento.'); else slugsEst.add(e.slug);
    if (typeof e.nombre !== 'string' || e.nombre.trim().length < 3) err('falta nombre (del negocio o descriptivo, como «Puesto de hamacas»).');
    if (!TIPOS_ESTABLECIMIENTO.includes(e.tipo)) err(`tipo desconocido «${e.tipo}».`);
    if (!cats.has(e.categoria)) err(`categoría desconocida «${e.categoria}».`);
    if (!secs.has(e.sector)) err(`sector desconocido «${e.sector}».`);
    revisarUbicacion(e.ubicacion, err, { lugares, fuentes, exigirFuente: true });
    if (e.horario !== undefined && (typeof e.horario.texto !== 'string' || !fuentes.has(e.horario.fuente))) err('horario sin texto o sin fuente.');
    if (e.presencia !== undefined) permitidos(e.presencia, ['web', 'redes', 'maps'], err);
    if (e.descripcion !== undefined && (typeof e.descripcion !== 'string' || e.descripcion.length > 300)) err('descripción de más de 300 caracteres.');
    if (!fechaValida(e.actualizado) || e.actualizado > hoy) err('fecha de actualización inválida o futura.');
    fuentesOk(e.fuentes, err);
    marcaPrueba(e, err);
  });

  // Ofertas: qué se consigue dónde
  const ids = new Set();
  d.ofertas.forEach((of, i) => {
    const err = m => errores.push(`Oferta #${i + 1} («${of?.id ?? '?'}»): ${m}`);
    permitidos(of, ['id', 'producto', 'establecimiento', 'venta', 'unidad', 'precio', 'minimo', 'disponibilidad', 'comprobado', 'evidencia', 'fuentes', 'nota', 'prueba'], err);
    if (typeof of.id !== 'string' || ids.has(of.id)) err('id ausente o repetido.'); else ids.add(of.id);
    if (!productos.has(of.producto)) err(`producto desconocido «${of.producto}» (agrégalo al catálogo).`);
    const est = establecimientos.get(of.establecimiento);
    if (!est) err(`establecimiento desconocido «${of.establecimiento}».`);
    if (!Object.hasOwn(VENTAS, of.venta)) err('venta debe ser detal, mayor o ambos.');
    if (!UNIDADES.includes(of.unidad)) err(`unidad desconocida «${of.unidad}».`);
    if (of.precio !== undefined) {
      permitidos(of.precio, ['monto', 'nota'], err);
      if (typeof of.precio.monto !== 'number' || !(of.precio.monto > 0) || of.precio.monto > 100000) err('precio inválido.');
    }
    if (of.minimo !== undefined && (typeof of.minimo.cantidad !== 'number' || of.minimo.cantidad <= 0 || !UNIDADES.includes(of.minimo.unidad))) err('cantidad mínima inválida.');
    if (!Object.hasOwn(DISPONIBILIDADES, of.disponibilidad)) err('disponibilidad desconocida.');
    if (of.disponibilidad === 'confirmada' && of.evidencia !== 'comprobado-presencial' && of.evidencia !== 'confirmado-propietario') err('una existencia «confirmada» necesita visita o confirmación del propietario.');
    if (!fechaValida(of.comprobado) || of.comprobado > hoy) err('fecha de comprobación inválida o futura.');
    const ev = EVIDENCIAS[of.evidencia];
    if (!ev || of.evidencia === 'desactualizado') err(`evidencia desconocida «${of.evidencia}» (desactualizado se calcula solo).`);
    const fs = fuentesOk(of.fuentes, err);
    if (ev && fs.length && !fs.some(f => ev.fuentes.includes(f.tipo))) err(`la evidencia «${ev.etiqueta}» necesita una fuente de tipo ${ev.fuentes.join(' o ')}.`);
    if (fs.some(f => f.fecha > hoy)) err('fuente con fecha futura.');
    marcaPrueba(of, err);
  });

  return errores;
}

/**
 * Decide qué páginas por necesidad existen y cuáles se indexan (sección 11: nada vacío ni artificial).
 * @returns {{productos: Map<string,{generar:boolean, indexar:boolean, establecimientos:number}>, mayoristas:{generar:boolean, indexar:boolean}, mercados: Map<string,{generar:boolean, indexar:boolean}>, hayMercados: boolean, mercadosIndexar: boolean}}
 */
export function planPublicacion(d, hoy) {
  const comprobadas = d.ofertas.filter(o => ofertaComprobada(o, hoy));
  const productos = new Map();
  for (const p of d.catalogo) {
    const visibles = d.ofertas.filter(o => o.producto === p.id && o.evidencia !== 'pendiente');
    const ests = new Set(comprobadas.filter(o => o.producto === p.id).map(o => o.establecimiento));
    productos.set(p.id, { generar: visibles.length > 0, indexar: ests.size >= MIN_ESTABLECIMIENTOS_INDEXAR, establecimientos: ests.size });
  }
  const mayor = new Set(comprobadas.filter(o => o.venta !== 'detal').map(o => o.establecimiento));
  const mayorVisibles = d.ofertas.some(o => o.venta !== 'detal' && o.evidencia !== 'pendiente');
  const mercados = new Map();
  for (const l of d.lugares.filter(x => x.tipo === 'mercado')) {
    const dentro = d.establecimientos.filter(e => e.ubicacion?.lugar === l.id).map(e => e.id);
    const conOfertas = new Set(comprobadas.filter(o => dentro.includes(o.establecimiento)).map(o => o.establecimiento));
    const visibles = d.ofertas.some(o => dentro.includes(o.establecimiento) && o.evidencia !== 'pendiente');
    mercados.set(l.id, { generar: visibles, indexar: conOfertas.size >= MIN_ESTABLECIMIENTOS_INDEXAR });
  }
  return {
    productos,
    mayoristas: { generar: mayorVisibles, indexar: mayor.size >= MIN_ESTABLECIMIENTOS_INDEXAR },
    mercados,
    hayMercados: [...mercados.values()].some(m => m.generar),
    mercadosIndexar: [...mercados.values()].some(m => m.indexar)
  };
}

/** Ruta pública de la página de un producto o servicio. */
export function rutaProducto(p) {
  return p.tipo === 'servicio' ? `penonome/servicios/${p.slug}/` : `penonome/donde-comprar/${p.slug}/`;
}
