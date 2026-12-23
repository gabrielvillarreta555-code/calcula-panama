// Validación de la base de datos comercial (BLS-CC-001).
// Se ejecuta al compilar (astro.config.mjs), en `npm run validar:datos` y en las pruebas.
// Si algo falla, la compilación se detiene: así nunca sale a producción un negocio
// ficticio ni un dato de contacto sin autorización registrada (Ley 81 de 2019).

/** Campos que una ficha puede tener. Cualquier otro se rechaza para no publicar datos de más. */
export const CAMPOS_PERMITIDOS = new Set([
  'id', 'slug', 'nombre', 'categoria', 'sector', 'referencia', 'descripcion', 'productos',
  'horario', 'pagos', 'entregas', 'contacto', 'ubicacion', 'fotos', 'actualizado',
  'confirmacion', 'autorizacion', 'prueba'
]);

/** Datos que solo se publican si el negocio los autorizó por escrito. */
export const CAMPOS_CON_AUTORIZACION = ['whatsapp', 'telefono', 'ubicacion', 'fotos'];

const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Producción: celulares panameños (507 + 8 dígitos que empiezan en 6) y fijos (507 + 7 dígitos).
const WHATSAPP_REAL = /^5076\d{7}$/;
const TELEFONO_REAL = /^507(?:6\d{7}|[2-9]\d{6})$/;
// Prueba: números que no existen (507 0000…), para que un botón de ejemplo nunca escriba a una persona real.
const WHATSAPP_PRUEBA = /^50700000\d{3}$/;
const TELEFONO_PRUEBA = /^5070000\d{3}$/;

const MAPS = /^https:\/\/(?:www\.google\.com\/maps\/|maps\.app\.goo\.gl\/|goo\.gl\/maps\/)/;

function fechaValida(texto) {
  if (typeof texto !== 'string' || !FECHA.test(texto)) return false;
  const d = new Date(`${texto}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === texto;
}

/**
 * @param {unknown[]} negocios
 * @param {{ modo: 'produccion' | 'prueba', categorias: {slug:string}[], sectores: {slug:string}[], hoy?: string }} opciones
 * @returns {string[]} lista de errores (vacía si todo está bien)
 */
export function validarNegocios(negocios, opciones) {
  const errores = [];
  const { modo, categorias, sectores } = opciones;
  const hoy = opciones.hoy ?? new Date().toISOString().slice(0, 10);
  const cats = new Set(categorias.map(c => c.slug));
  const secs = new Set(sectores.map(s => s.slug));
  const slugs = new Set();
  const ids = new Set();

  if (!Array.isArray(negocios)) return ['La base de datos debe ser una lista (array) de negocios.'];

  negocios.forEach((n, i) => {
    const donde = `Negocio #${i + 1}${n && typeof n === 'object' && n.nombre ? ` («${n.nombre}»)` : ''}`;
    const err = m => errores.push(`${donde}: ${m}`);
    if (!n || typeof n !== 'object' || Array.isArray(n)) { err('no es un objeto.'); return; }

    for (const clave of Object.keys(n)) {
      if (!CAMPOS_PERMITIDOS.has(clave)) err(`campo no permitido «${clave}» (no se publican reseñas, calificaciones ni datos extra).`);
    }

    // Identidad
    if (typeof n.id !== 'string' || !n.id) err('falta id.');
    else if (ids.has(n.id)) err(`id repetido «${n.id}».`);
    else ids.add(n.id);
    if (typeof n.slug !== 'string' || !SLUG.test(n.slug)) err('slug inválido (solo minúsculas, números y guiones).');
    else if (slugs.has(n.slug)) err(`slug repetido «${n.slug}».`);
    else slugs.add(n.slug);
    if (typeof n.nombre !== 'string' || n.nombre.trim().length < 2) err('falta nombre.');

    // Clasificación
    if (!cats.has(n.categoria)) err(`categoría desconocida «${n.categoria}».`);
    if (!secs.has(n.sector)) err(`sector desconocido «${n.sector}» (debe ser un corregimiento de Penonomé).`);
    if (!Array.isArray(n.productos) || n.productos.length === 0 || n.productos.some(p => typeof p !== 'string' || !p.trim())) err('productos debe ser una lista de textos con al menos uno.');
    if (n.descripcion !== undefined && (typeof n.descripcion !== 'string' || n.descripcion.length > 300)) err('descripción de más de 300 caracteres.');

    // Fechas
    if (!fechaValida(n.actualizado)) err('fecha de actualización inválida (AAAA-MM-DD).');
    else if (n.actualizado > hoy) err('la fecha de actualización está en el futuro.');
    if (n.confirmacion !== undefined && n.confirmacion !== null) {
      if (!fechaValida(n.confirmacion.fecha)) err('fecha de confirmación inválida.');
      if (typeof n.confirmacion.medio !== 'string' || !n.confirmacion.medio) err('falta el medio de confirmación.');
    }

    // Autorización escrita (ajuste 3 del CEO / Ley 81 de 2019)
    const aut = n.autorizacion;
    const camposAutorizados = new Set(aut && Array.isArray(aut.campos) ? aut.campos : []);
    if (!aut || typeof aut !== 'object') err('falta la autorización del negocio: no se publica sin ella.');
    else {
      if (typeof aut.referencia !== 'string' || !aut.referencia) err('la autorización no tiene referencia.');
      if (!fechaValida(aut.fecha)) err('la autorización no tiene fecha válida.');
      else if (aut.fecha > hoy) err('la autorización tiene fecha futura.');
      if (!Array.isArray(aut.campos)) err('la autorización debe listar qué datos se pueden publicar (campos).');
      if (modo === 'produccion' && typeof aut.referencia === 'string' && !/^AUT-\d{4}-\d{3,}$/.test(aut.referencia)) err('referencia de autorización con formato distinto de AUT-AAAA-NNN.');
    }

    // Contacto
    const c = n.contacto ?? {};
    if (typeof c !== 'object' || Array.isArray(c)) err('contacto debe ser un objeto.');
    for (const clave of Object.keys(c)) if (!['whatsapp', 'telefono'].includes(clave)) err(`dato de contacto no permitido «${clave}».`);
    const reWa = modo === 'prueba' ? WHATSAPP_PRUEBA : WHATSAPP_REAL;
    const reTel = modo === 'prueba' ? TELEFONO_PRUEBA : TELEFONO_REAL;
    if (c.whatsapp !== undefined) {
      if (typeof c.whatsapp !== 'string' || !reWa.test(c.whatsapp)) err(modo === 'prueba' ? 'WhatsApp de prueba debe ser 50700000NNN (número inexistente).' : 'WhatsApp inválido (507 + celular de 8 dígitos que empieza en 6).');
      if (!camposAutorizados.has('whatsapp')) err('publica WhatsApp sin autorización para ese dato.');
    }
    if (c.telefono !== undefined) {
      if (typeof c.telefono !== 'string' || !reTel.test(c.telefono)) err(modo === 'prueba' ? 'teléfono de prueba debe ser 5070000NNN (número inexistente).' : 'teléfono inválido (507 + 7 u 8 dígitos).');
      if (!camposAutorizados.has('telefono')) err('publica teléfono sin autorización para ese dato.');
    }

    // Ubicación
    if (n.ubicacion !== undefined) {
      const u = n.ubicacion;
      const tieneCoords = typeof u?.lat === 'number' && typeof u?.lng === 'number';
      if (!tieneCoords && typeof u?.mapsUrl !== 'string') err('ubicación sin coordenadas ni enlace de Google Maps.');
      if (tieneCoords && (u.lat < 7.9 || u.lat > 9.1 || u.lng < -81 || u.lng > -79.9)) err('coordenadas fuera de la provincia de Coclé.');
      if (u?.mapsUrl !== undefined && (typeof u.mapsUrl !== 'string' || !MAPS.test(u.mapsUrl))) err('el enlace de ubicación debe ser de Google Maps (https).');
      if (!camposAutorizados.has('ubicacion')) err('publica ubicación sin autorización para ese dato.');
    }

    // Fotos
    if (n.fotos !== undefined) {
      if (!Array.isArray(n.fotos)) err('fotos debe ser una lista.');
      else if (n.fotos.length > 0 && !camposAutorizados.has('fotos')) err('publica fotos sin autorización para ese dato.');
    }

    // Prueba frente a producción (ajuste 5 del CEO)
    if (modo === 'produccion') {
      if (n.prueba === true) err('es un negocio de prueba y no puede salir en producción.');
      if (typeof n.id === 'string' && n.id.startsWith('cc-prueba')) err('id de prueba en producción.');
    } else if (n.prueba !== true) {
      err('los datos de prueba deben marcarse con "prueba": true.');
    }
  });

  return errores;
}
