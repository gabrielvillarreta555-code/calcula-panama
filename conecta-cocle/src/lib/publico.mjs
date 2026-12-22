// Datos públicos de Conecta Coclé 0.4: fichas de lugares tomadas de OpenStreetMap y precios oficiales de
// referencia. Nada de esto está comprobado por nosotros: cada ficha dice de dónde salió y cuándo, se marca
// como «dato público sin verificar» y su dueño puede reclamarla o corregirla. Lo que una ficha «podría
// tener» sale del tipo de tienda, nunca de una afirmación inventada.
// JavaScript plano para que lo lean astro.config.mjs, los scripts y las pruebas sin compilar.

import { UNIDADES, mesesEntre, MESES_VIGENCIA } from './comercio.mjs';

export const LICENCIA_OSM = {
  nombre: 'Open Database License (ODbL) 1.0',
  codigo: 'ODbL-1.0',
  credito: '© colaboradores de OpenStreetMap',
  url: 'https://www.openstreetmap.org/copyright'
};

/** Etiquetas de OpenStreetMap que se copian. Nada de teléfonos, correos, WhatsApp ni nombres de dueños u operadores. */
export const ETIQUETAS_PERMITIDAS = ['name', 'shop', 'craft', 'amenity', 'opening_hours', 'website', 'contact:website',
  'addr:street', 'addr:housenumber', 'addr:place', 'addr:city'];

export const NATURALEZAS_PRECIO = {
  consumidor: 'Precio al consumidor',
  productor: 'Precio pagado al productor',
  tope: 'Precio máximo fijado por el Estado'
};

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const PERIODO = /^\d{4}(?:-\d{2})?$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ID_OSM = /^osm-(node|way|relation)-(\d+)$/;
const ID_PRUEBA = /^pp-/;
const HUELLA_FICTICIA = /\b(?:ejemplo|ficticio|ficticia|prueba)\b/i;
const CLAVES_TIPO = ['shop', 'craft', 'amenity'];

function fechaValida(t) {
  if (typeof t !== 'string' || !FECHA.test(t)) return false;
  const d = new Date(`${t}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === t;
}
const enCocle = (lat, lng) => typeof lat === 'number' && typeof lng === 'number' && lat >= 7.9 && lat <= 9.1 && lng >= -81 && lng <= -79.9;

export function slugificar(t) {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
}

/** La primera regla del mapeo que coincide con las etiquetas del elemento (shop, luego craft, luego amenity). */
export function reglaDe(tags, mapeo) {
  for (const k of CLAVES_TIPO) {
    if (!tags[k]) continue;
    const r = mapeo.find(m => m.etiqueta === `${k}=${tags[k]}`);
    if (r) return r;
  }
  return undefined;
}

// ---------- Corregimientos: punto dentro de polígono ----------

/** Une los tramos (ways) de una relación de límite en anillos cerrados. Devuelve listas de [lng, lat]. */
export function armarAnillos(tramos) {
  const pendientes = tramos.filter(t => t.length >= 2).map(t => t.slice());
  const anillos = [];
  const igual = (a, b) => a[0] === b[0] && a[1] === b[1];
  while (pendientes.length) {
    const anillo = pendientes.shift();
    let avanzo = true;
    while (!igual(anillo[0], anillo[anillo.length - 1]) && avanzo) {
      avanzo = false;
      const fin = anillo[anillo.length - 1];
      for (let i = 0; i < pendientes.length; i++) {
        const t = pendientes[i];
        if (igual(t[0], fin)) { anillo.push(...t.slice(1)); }
        else if (igual(t[t.length - 1], fin)) { anillo.push(...t.slice(0, -1).reverse()); }
        else continue;
        pendientes.splice(i, 1);
        avanzo = true;
        break;
      }
    }
    if (anillo.length >= 4 && igual(anillo[0], anillo[anillo.length - 1])) anillos.push(anillo);
  }
  return anillos;
}

function dentroDeAnillo(lng, lat, anillo) {
  let dentro = false;
  for (let i = 0, j = anillo.length - 1; i < anillo.length; j = i++) {
    const [xi, yi] = anillo[i];
    const [xj, yj] = anillo[j];
    if ((yi > lat) !== (yj > lat) && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
}

/** Sector (corregimiento) que contiene el punto, o undefined si no cae en ninguno conocido. */
export function sectorDe(lat, lng, limites) {
  for (const l of limites) {
    const exteriores = l.anillos.filter(a => dentroDeAnillo(lng, lat, a));
    const huecos = (l.huecos ?? []).filter(a => dentroDeAnillo(lng, lat, a));
    if (exteriores.length % 2 === 1 && huecos.length === 0) return l.sector;
  }
  return undefined;
}

/**
 * Límites de corregimiento a partir de las relaciones de Overpass («out geom»). `sectores` trae
 * los nombres oficiales; se comparan sin tildes ni mayúsculas.
 */
export function limitesDesdeOverpass(json, sectores) {
  const clave = t => slugificar(t ?? '');
  const porNombre = new Map(sectores.map(s => [clave(s.nombre.replace(/\s*\(cabecera\)\s*$/i, '')), s.slug]));
  const limites = [];
  for (const el of json.elements ?? []) {
    if (el.type !== 'relation' || el.tags?.boundary !== 'administrative') continue;
    const sector = porNombre.get(clave(el.tags.name));
    if (!sector) continue;
    const tramos = rol => (el.members ?? []).filter(m => m.type === 'way' && (m.role || 'outer') === rol && Array.isArray(m.geometry))
      .map(m => m.geometry.map(p => [p.lon, p.lat]));
    limites.push({ sector, anillos: armarAnillos(tramos('outer')), huecos: armarAnillos(tramos('inner')) });
  }
  return limites;
}

// ---------- Conversión de OpenStreetMap a fichas ----------

function web(tags) {
  const u = tags.website ?? tags['contact:website'];
  if (typeof u !== 'string') return undefined;
  try {
    const url = new URL(u.trim());
    return url.protocol === 'https:' ? url.href : undefined;
  } catch { return undefined; }
}

/**
 * Convierte la respuesta de Overpass en fichas públicas.
 * @param {{elements: any[]}} json
 * @param {{fecha: string, fuente: string, mapeo: any[], limites?: any[]}} o
 */
export function convertirOverpass(json, o) {
  const fichas = [];
  const descartados = { sinNombre: 0, sinTipoConocido: 0, sinUbicacion: 0, fueraDeCocle: 0 };
  const slugs = new Set();
  for (const el of json.elements ?? []) {
    if (!['node', 'way', 'relation'].includes(el.type) || !el.tags) continue;
    if (el.type === 'relation' && el.tags.boundary === 'administrative') continue;
    const tags = Object.fromEntries(Object.entries(el.tags).filter(([k]) => ETIQUETAS_PERMITIDAS.includes(k)));
    const nombre = typeof tags.name === 'string' ? tags.name.trim().replace(/\s+/g, ' ') : '';
    if (nombre.length < 3) { descartados.sinNombre++; continue; }
    const regla = reglaDe(tags, o.mapeo);
    if (!regla) { descartados.sinTipoConocido++; continue; }
    const lat = el.lat ?? el.center?.lat;
    const lng = el.lon ?? el.center?.lon;
    if (typeof lat !== 'number' || typeof lng !== 'number') { descartados.sinUbicacion++; continue; }
    if (!enCocle(lat, lng)) { descartados.fueraDeCocle++; continue; }
    let slug = `${slugificar(nombre) || 'lugar'}-${el.type[0]}${el.id}`;
    while (slugs.has(slug)) slug += '-2';
    slugs.add(slug);
    const direccion = [[tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(' '), tags['addr:place'], tags['addr:city']]
      .filter(Boolean).join(', ');
    const sector = o.limites ? sectorDe(lat, lng, o.limites) : undefined;
    const sitio = web(tags);
    fichas.push({
      id: `osm-${el.type}-${el.id}`,
      slug,
      nombre,
      etiqueta: regla.etiqueta,
      categoria: regla.categoria,
      ...(sector ? { sector } : {}),
      ubicacion: { lat: Math.round(lat * 1e6) / 1e6, lng: Math.round(lng * 1e6) / 1e6 },
      ...(direccion ? { direccion: direccion.slice(0, 200) } : {}),
      ...(typeof tags.opening_hours === 'string' ? { horario: tags.opening_hours.slice(0, 200) } : {}),
      ...(sitio ? { web: sitio } : {}),
      osm: { tipo: el.type, id: el.id },
      fuente: o.fuente,
      actualizado: o.fecha
    });
  }
  fichas.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es') || a.id.localeCompare(b.id));
  return { fichas, descartados };
}

/** Consulta de Overpass para el distrito de Penonomé: comercios con nombre y límites de corregimientos. */
export function consultaOverpass(distrito = 'Penonomé') {
  return `[out:json][timeout:120];
area["boundary"="administrative"]["admin_level"="6"]["name"="${distrito}"]->.d;
(
  nwr(area.d)["shop"]["name"];
  nwr(area.d)["craft"]["name"];
  nwr(area.d)["amenity"~"^(marketplace|pharmacy|veterinary)$"]["name"];
);
out center tags;
rel(area.d)["boundary"="administrative"]["admin_level"="8"];
out geom;`;
}

// ---------- Horario de OpenStreetMap en palabras ----------

const DIAS = { Mo: 'lun', Tu: 'mar', We: 'mié', Th: 'jue', Fr: 'vie', Sa: 'sáb', Su: 'dom', PH: 'feriados' };
/** «Mo-Sa 08:00-18:00; Su off» → «lun a sáb 08:00-18:00; dom cerrado». Lo que no reconoce lo deja igual. */
export function horarioEnPalabras(h) {
  if (h.trim() === '24/7') return 'Abierto las 24 horas';
  return h.replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH)-(Mo|Tu|We|Th|Fr|Sa|Su)\b/g, (_, a, b) => `${DIAS[a]} a ${DIAS[b]}`)
    .replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH)\b/g, d => DIAS[d])
    .replace(/\boff\b/g, 'cerrado')
    .replace(/,\s*/g, ', ');
}

// ---------- Validación ----------

function permitidos(obj, campos, err) {
  for (const k of Object.keys(obj ?? {})) if (!campos.includes(k)) err(`campo no permitido «${k}».`);
}

/** Antigüedad de una ficha pública: a los 6 meses se muestra como posiblemente desactualizada. */
export const fichaVieja = (f, hoy) => mesesEntre(f.actualizado, hoy) >= MESES_VIGENCIA;

/** Un precio oficial se muestra en producción solo cuando una persona lo comparó con el documento. */
export const precioVisible = (p, modo) => modo === 'prueba' || fechaValida(p.revisado);

/**
 * Valida los datos públicos. Devuelve una lista de errores (vacía si todo está bien).
 * @param {{fuentes:any[], fichas:any[], precios:any[]}} pub
 * @param {{modo:'produccion'|'prueba', hoy:string, mapeo:any[], catalogo:any[], categorias:any[], sectores:any[], idsEstablecimientos:Set<string>}} o
 */
export function validarPublico(pub, o) {
  const errores = [];
  const prod = o.modo === 'produccion';
  const cats = new Set(o.categorias.map(c => c.slug));
  const secs = new Set(o.sectores.map(s => s.slug));
  const productos = new Set(o.catalogo.map(p => p.id));
  const reglas = new Map(o.mapeo.map(m => [m.etiqueta, m]));

  o.mapeo.forEach((m, i) => {
    const err = t => errores.push(`Mapeo OSM #${i + 1} («${m?.etiqueta ?? '?'}»): ${t}`);
    permitidos(m, ['etiqueta', 'clase', 'categoria', 'productos'], err);
    if (!/^(shop|craft|amenity)=[a-z_]+$/.test(m.etiqueta ?? '')) err('etiqueta inválida.');
    if (!cats.has(m.categoria)) err(`categoría desconocida «${m.categoria}».`);
    for (const p of m.productos ?? []) if (!productos.has(p)) err(`producto desconocido «${p}».`);
  });

  const marca = (x, err) => {
    if (prod) {
      if (x.prueba === true) err('es un dato de prueba y no puede salir en producción.');
      if (typeof x.id === 'string' && ID_PRUEBA.test(x.id)) err('tiene un id de prueba en producción.');
      if (typeof x.nombre === 'string' && HUELLA_FICTICIA.test(x.nombre)) err('su nombre parece de prueba y no puede salir en producción.');
    } else if (x.prueba !== true) err('los datos de prueba deben llevar "prueba": true.');
  };

  const fuentes = new Map();
  (pub.fuentes ?? []).forEach((f, i) => {
    const err = t => errores.push(`Fuente pública #${i + 1} («${f?.id ?? '?'}»): ${t}`);
    permitidos(f, ['id', 'tipo', 'descripcion', 'fecha', 'url', 'licencia', 'credito', 'prueba'], err);
    if (typeof f.id !== 'string' || fuentes.has(f.id)) err('id ausente o repetido.'); else fuentes.set(f.id, f);
    if (f.tipo !== 'fuente-publica') err('el tipo debe ser «fuente-publica».');
    if (typeof f.descripcion !== 'string' || f.descripcion.length < 5) err('falta descripción.');
    if (!fechaValida(f.fecha) || f.fecha > o.hoy) err('fecha inválida o futura.');
    if (!/^https:\/\//.test(f.url ?? '')) err('falta la URL https de la fuente.');
    if (typeof f.licencia !== 'string' || !f.licencia) err('falta la licencia (por ejemplo ODbL-1.0).');
    if (typeof f.credito !== 'string' || !f.credito) err('falta el crédito que exige la licencia.');
    marca(f, err);
  });

  const ids = new Set();
  const slugs = new Set();
  (pub.fichas ?? []).forEach((f, i) => {
    const err = t => errores.push(`Ficha pública #${i + 1} («${f?.nombre ?? '?'}»): ${t}`);
    // Sin teléfono, WhatsApp, correo ni nombres de personas: una ficha pública no publica datos de contacto.
    permitidos(f, ['id', 'slug', 'nombre', 'etiqueta', 'categoria', 'sector', 'ubicacion', 'direccion', 'horario', 'web', 'osm',
      'fuente', 'actualizado', 'reemplazadaPor', 'prueba'], err);
    if (typeof f.id !== 'string' || ids.has(f.id)) err('id ausente o repetido.'); else ids.add(f.id);
    if (o.idsEstablecimientos.has(f.id)) err('su id choca con un establecimiento.');
    if (!SLUG.test(f.slug ?? '') || slugs.has(f.slug)) err('slug inválido o repetido.'); else slugs.add(f.slug);
    if (typeof f.nombre !== 'string' || f.nombre.trim().length < 3) err('falta nombre.');
    const regla = reglas.get(f.etiqueta);
    if (!regla) err(`etiqueta de OpenStreetMap sin mapeo «${f.etiqueta}».`);
    else if (regla.categoria !== f.categoria) err('la categoría no coincide con la del mapeo.');
    if (f.sector !== undefined && !secs.has(f.sector)) err(`sector desconocido «${f.sector}».`);
    permitidos(f.ubicacion, ['lat', 'lng'], err);
    if (!enCocle(f.ubicacion?.lat, f.ubicacion?.lng)) err('coordenadas ausentes o fuera de Coclé.');
    if (f.direccion !== undefined && (typeof f.direccion !== 'string' || f.direccion.length > 200)) err('dirección inválida.');
    if (f.horario !== undefined && (typeof f.horario !== 'string' || f.horario.length > 200)) err('horario inválido.');
    if (f.web !== undefined && !/^https:\/\//.test(f.web)) err('la web debe ser https.');
    if (prod) {
      const m = ID_OSM.exec(f.id ?? '');
      if (!m) err('en producción el id debe ser osm-node|way|relation-número.');
      else if (f.osm?.tipo !== m[1] || String(f.osm?.id) !== m[2]) err('el elemento de OpenStreetMap no coincide con el id.');
    }
    const fuente = fuentes.get(f.fuente);
    if (!fuente) err(`fuente desconocida «${f.fuente}».`);
    if (!fechaValida(f.actualizado) || f.actualizado > o.hoy) err('fecha de actualización inválida o futura.');
    if (f.reemplazadaPor !== undefined && !o.idsEstablecimientos.has(f.reemplazadaPor)) err(`reemplazadaPor apunta a un establecimiento que no existe «${f.reemplazadaPor}».`);
    marca(f, err);
  });

  // Fichas que su dueño pidió quitar: el importador no las vuelve a traer.
  if (pub.retiradas !== undefined && (!Array.isArray(pub.retiradas) || pub.retiradas.some(x => typeof x !== 'string'))) errores.push('«retiradas» debe ser una lista de ids.');
  for (const id of pub.retiradas ?? []) if (ids.has(id)) errores.push(`La ficha «${id}» está retirada y no puede seguir en la lista de fichas.`);

  const idsPrecio = new Set();
  (pub.precios ?? []).forEach((p, i) => {
    const err = t => errores.push(`Precio oficial #${i + 1} («${p?.id ?? '?'}»): ${t}`);
    permitidos(p, ['id', 'producto', 'descripcion', 'monto', 'unidad', 'naturaleza', 'ambito', 'periodo', 'fuente', 'revisado', 'prueba'], err);
    if (typeof p.id !== 'string' || idsPrecio.has(p.id)) err('id ausente o repetido.'); else idsPrecio.add(p.id);
    if (!productos.has(p.producto)) err(`producto desconocido «${p.producto}».`);
    if (typeof p.descripcion !== 'string' || p.descripcion.length < 3) err('falta la descripción tal como la nombra la fuente.');
    if (typeof p.monto !== 'number' || !(p.monto > 0) || p.monto > 100000) err('monto inválido.');
    if (!UNIDADES.includes(p.unidad)) err(`unidad desconocida «${p.unidad}».`);
    if (!Object.hasOwn(NATURALEZAS_PRECIO, p.naturaleza)) err('naturaleza debe ser consumidor, productor o tope.');
    if (typeof p.ambito !== 'string' || p.ambito.length < 3) err('falta el ámbito (por ejemplo «Promedio nacional»).');
    if (!PERIODO.test(p.periodo ?? '')) err('periodo debe ser AAAA o AAAA-MM.');
    permitidos(p.fuente, ['organismo', 'titulo', 'url', 'ubicacion', 'consultado'], err);
    if (typeof p.fuente?.organismo !== 'string' || typeof p.fuente?.titulo !== 'string') err('falta organismo o título de la fuente.');
    if (!/^https:\/\//.test(p.fuente?.url ?? '')) err('falta la URL https del documento.');
    if (!fechaValida(p.fuente?.consultado) || p.fuente.consultado > o.hoy) err('fecha de consulta inválida o futura.');
    if (p.revisado !== undefined && (!fechaValida(p.revisado) || p.revisado > o.hoy)) err('fecha de revisión inválida o futura.');
    if (prod) { if (p.prueba === true || ID_PRUEBA.test(p.id ?? '')) err('es un dato de prueba y no puede salir en producción.'); }
    else if (p.prueba !== true) err('los datos de prueba deben llevar "prueba": true.');
  });

  return errores;
}
