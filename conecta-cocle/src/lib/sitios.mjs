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
  /** @type {{nombre?: string, horario?: string, rangoPrecios?: string}} */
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
      // Teléfonos y correos se ignoran a propósito: se publican solo con autorización escrita.
    }
    for (const v of Object.values(x)) if (v && typeof v === 'object') visitar(v);
  };
  for (const b of bloques) { try { visitar(JSON.parse(b)); } catch { /* bloque mal formado: se ignora */ } }
  return { productos, negocio };
}
