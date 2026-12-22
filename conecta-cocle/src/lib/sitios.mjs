// Lectura de sitios web públicos de los propios negocios (BLS-CC-003 + 0.4). Sin IA de pago: solo se leen
// los datos estructurados que el negocio publica para buscadores (JSON-LD de schema.org). El resultado es
// una lista de candidatos para revisión humana: nada de esto se publica solo.

/** ¿El robots.txt deja leer esta ruta a cualquier robot? Lectura sencilla de los grupos «User-agent: *». */
export function permitidoPorRobots(robots, ruta) {
  const lineas = robots.split(/\r?\n/).map(l => l.replace(/#.*/, '').trim()).filter(Boolean);
  let aplica = false;
  let enGrupo = false;
  const reglas = [];
  for (const l of lineas) {
    const [k, ...v] = l.split(':');
    const clave = k.trim().toLowerCase();
    const valor = v.join(':').trim();
    if (clave === 'user-agent') {
      if (!enGrupo) aplica = false;
      enGrupo = true;
      if (valor === '*') aplica = true;
    } else {
      enGrupo = false;
      if (aplica && (clave === 'disallow' || clave === 'allow') && valor) reglas.push({ permitir: clave === 'allow', prefijo: valor.replace(/\*$/, '') });
    }
  }
  const coinciden = reglas.filter(r => ruta.startsWith(r.prefijo)).sort((a, b) => b.prefijo.length - a.prefijo.length);
  return coinciden.length ? coinciden[0].permitir : true;
}

const tipos = x => [].concat(x?.['@type'] ?? []);

/** Extrae productos con precio y datos del negocio de los bloques JSON-LD de una página. */
export function extraerJsonLd(html) {
  const productos = [];
  /** @type {{nombre?: string, horario?: string, rangoPrecios?: string, direccion?: string, geo?: {lat:number,lng:number}}} */
  const negocio = {};
  const bloques = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  const visitar = x => {
    if (Array.isArray(x)) { x.forEach(visitar); return; }
    if (!x || typeof x !== 'object') return;
    const t = tipos(x);
    if (t.includes('Product') && typeof x.name === 'string') {
      const ofertas = [].concat(x.offers ?? []).flatMap(o => o?.['@type'] === 'AggregateOffer' ? [{ precio: o.lowPrice, moneda: o.priceCurrency }] : [{ precio: o?.price, moneda: o?.priceCurrency, disponibilidad: o?.availability }]);
      productos.push({ nombre: x.name.slice(0, 120), ofertas: ofertas.filter(o => o.precio !== undefined).map(o => ({ ...o, precio: Number(o.precio) })) });
    }
    if (t.some(y => /Store|LocalBusiness|Shop|Repair/.test(y))) {
      if (typeof x.name === 'string') negocio.nombre = x.name.slice(0, 120);
      if (x.openingHours) negocio.horario = [].concat(x.openingHours).join('; ').slice(0, 200);
      if (typeof x.priceRange === 'string') negocio.rangoPrecios = x.priceRange.slice(0, 20);
      const dir = [].concat(x.address ?? [])[0];
      if (typeof dir === 'string') negocio.direccion = dir.slice(0, 200);
      else if (dir && typeof dir === 'object') negocio.direccion = [dir.streetAddress, dir.addressLocality].filter(v => typeof v === 'string').join(', ').slice(0, 200) || undefined;
      const geo = x.geo;
      if (geo && Number.isFinite(Number(geo.latitude)) && Number.isFinite(Number(geo.longitude))) negocio.geo = { lat: Number(geo.latitude), lng: Number(geo.longitude) };
      // Teléfonos y correos se ignoran a propósito: se publican solo con autorización escrita.
    }
    for (const v of Object.values(x)) if (v && typeof v === 'object') visitar(v);
  };
  for (const b of bloques) { try { visitar(JSON.parse(b)); } catch { /* bloque mal formado: se ignora */ } }
  return { productos, negocio };
}

/** Título y descripción de la página (para cuando el sitio no tiene JSON-LD). Solo ayudan a la revisión humana. */
export function extraerMeta(html) {
  const de = re => (re.exec(html)?.[1] ?? '').replace(/\s+/g, ' ').trim().slice(0, 200) || undefined;
  return {
    titulo: de(/<title[^>]*>([\s\S]*?)<\/title>/i),
    descripcion: de(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ?? de(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']*)["']/i)
  };
}

const SLUG = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
const normal = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/**
 * Convierte un candidato revisado (lo que el negocio publica en su propio sitio) en una referencia
 * editorial con su fuente «publicacion-establecimiento» y sus ofertas. La persona que revisa elige la
 * categoría, el corregimiento y qué productos del catálogo corresponden; nada se adivina.
 * @param {{nombre:string, url:string, leido:string, negocio?:any}} c
 * @param {{catalogo:any[], categoria:string, sector:string, tipo?:string, productos:{producto:string, venta?:string, unidad?:string, precio?:number, precioNota?:string}[], referencias?:string}} o
 */
export function candidatoAReferencia(c, o) {
  const errores = [];
  const slug = SLUG(c.negocio?.nombre ?? c.nombre);
  const fuenteId = `fw-${slug}-${c.leido}`;
  const geo = c.negocio?.geo;
  const referencias = o.referencias ?? c.negocio?.direccion;
  if (!geo && !referencias) errores.push('el sitio no dice dónde está: agrega referencias de ubicación que el propio sitio publique.');
  const ofertas = [];
  o.productos.forEach((v, i) => {
    const n = normal(v.producto);
    const p = o.catalogo.find(x => x.id === v.producto || normal(x.nombre) === n || x.sinonimos.some(s => normal(s) === n));
    if (!p) { errores.push(`«${v.producto}» no está en el catálogo.`); return; }
    ofertas.push({
      id: `ow-${slug}-${i + 1}`, producto: p.id, establecimiento: `ew-${slug}`, venta: v.venta ?? 'detal',
      unidad: v.unidad ?? (p.tipo === 'servicio' ? 'servicio' : 'unidad'),
      ...(typeof v.precio === 'number' ? { precio: { monto: v.precio, ...(v.precioNota ? { nota: v.precioNota } : {}) } } : {}),
      disponibilidad: 'desconocida', comprobado: c.leido, evidencia: 'publicado-establecimiento', fuentes: [fuenteId]
    });
  });
  const referencia = {
    id: `ew-${slug}`, slug, nombre: c.negocio?.nombre ?? c.nombre, tipo: o.tipo ?? 'tienda', categoria: o.categoria, sector: o.sector,
    ubicacion: { ...(geo ? { lat: geo.lat, lng: geo.lng } : {}), ...(referencias ? { referencias } : {}), fuente: fuenteId },
    ...(c.negocio?.horario ? { horario: { texto: c.negocio.horario, fuente: fuenteId } } : {}),
    presencia: { web: true },
    actualizado: c.leido, fuentes: [fuenteId]
  };
  const fuente = { id: fuenteId, tipo: 'publicacion-establecimiento', descripcion: `Publicado por el negocio en su sitio web (${new URL(c.url).hostname})`, fecha: c.leido, url: c.url };
  return { errores, referencia, fuente, ofertas };
}
