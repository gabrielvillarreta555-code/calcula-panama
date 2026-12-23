// Alta de un negocio real (validación con los primeros negocios, dic 2026). Convierte una «hoja de alta»
// escrita en palabras sencillas (lo que se anotó en la visita) en las tres piezas que usa el sitio:
// la ficha del negocio registrado, la fuente «propietario» y sus ofertas «confirmado-propietario».
// No publica nada por sí sola: el script valida todo con las reglas de producción antes de escribir.

const SLUG_LIMPIO = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
const normal = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Busca un producto del catálogo por id o por nombre (sin tildes ni mayúsculas). */
export function productoDelCatalogo(texto, catalogo) {
  const n = normal(String(texto ?? ''));
  return catalogo.find(p => p.id === texto || normal(p.nombre) === n || p.sinonimos.some(s => normal(s) === n));
}

/** Siguiente id libre del año: cc-2026-001, cc-2026-002… */
export function siguienteId(existentes, anio) {
  const usados = existentes.map(id => new RegExp(`^cc-${anio}-(\\d{3,})$`).exec(id)).filter(Boolean).map(m => Number(m[1]));
  return `cc-${anio}-${String((usados.length ? Math.max(...usados) : 0) + 1).padStart(3, '0')}`;
}

/**
 * @param {any} a hoja de alta
 * @param {{catalogo:any[], idsExistentes:string[], slugsExistentes:string[]}} o
 * @returns {{errores:string[], negocio?:any, fuente?:any, ofertas?:any[]}}
 */
export function convertirAlta(a, o) {
  const errores = [];
  const err = m => errores.push(m);
  for (const k of ['negocio', 'categoria', 'sector', 'autorizacion', 'confirmacion', 'vende']) if (a?.[k] === undefined) err(`falta «${k}».`);
  if (errores.length) return { errores };
  if (!Array.isArray(a.vende) || a.vende.length === 0) err('«vende» debe listar al menos un producto o servicio.');
  const fecha = a.confirmacion.fecha;
  const anio = String(fecha ?? '').slice(0, 4);
  const id = siguienteId(o.idsExistentes, anio);
  let slug = SLUG_LIMPIO(a.negocio);
  while (o.slugsExistentes.includes(slug)) slug += '-2';

  const contacto = {};
  if (a.whatsapp) contacto.whatsapp = String(a.whatsapp).replace(/\D/g, '');
  if (a.telefono) contacto.telefono = String(a.telefono).replace(/\D/g, '');

  const productos = [];
  const ofertas = [];
  const fuenteId = `fu-${slug}-${fecha}`;
  (Array.isArray(a.vende) ? a.vende : []).forEach((v, i) => {
    const p = productoDelCatalogo(v.producto, o.catalogo);
    if (!p) { err(`«${v.producto}» no está en el catálogo: agrégalo a catalogo.json o usa su nombre exacto.`); return; }
    productos.push(p.nombre);
    ofertas.push({
      id: `of-${slug}-${i + 1}`,
      producto: p.id,
      establecimiento: id,
      venta: v.venta ?? 'detal',
      unidad: v.unidad ?? (p.tipo === 'servicio' ? 'servicio' : 'unidad'),
      ...(typeof v.precio === 'number' ? { precio: { monto: v.precio, ...(v.precioNota ? { nota: v.precioNota } : {}) } } : {}),
      ...(v.minimo ? { minimo: v.minimo } : {}),
      disponibilidad: v.disponibilidad ?? 'habitual',
      comprobado: fecha,
      evidencia: 'confirmado-propietario',
      fuentes: [fuenteId],
      ...(v.nota ? { nota: v.nota } : {})
    });
  });

  const negocio = {
    id, slug, nombre: a.negocio.trim(), categoria: a.categoria, sector: a.sector,
    ...(a.referencia ? { referencia: a.referencia } : {}),
    ...(a.descripcion ? { descripcion: a.descripcion } : {}),
    productos: [...new Set(productos)],
    ...(a.horario ? { horario: a.horario } : {}),
    ...(a.pagos ? { pagos: a.pagos } : {}),
    ...(a.entregas ? { entregas: a.entregas } : {}),
    ...(Object.keys(contacto).length ? { contacto } : {}),
    ...(a.ubicacion ? { ubicacion: a.ubicacion } : {}),
    actualizado: fecha,
    confirmacion: a.confirmacion,
    autorizacion: a.autorizacion
  };
  const fuente = { id: fuenteId, tipo: 'propietario', descripcion: `Datos confirmados por el encargado de ${negocio.nombre} (${a.confirmacion.medio})`, fecha };
  return { errores, negocio, fuente, ofertas };
}
