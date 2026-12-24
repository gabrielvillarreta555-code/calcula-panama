// Registro de solicitudes de corrección, retiro y reclamo de fichas (orden de Gabriel, 24 dic 2026).
// Vive en src/data/solicitudes.json, dentro de un repositorio PÚBLICO: solo guarda la referencia de la
// ficha, el tipo, el medio, las fechas y el estado. Nunca nombres, correos, teléfonos ni el texto del mensaje.
// El mensaje original se queda en el Gmail de Gabriel.

export const TIPOS_SOLICITUD = { correccion: 'Corrección de un dato', retiro: 'Quitar la ficha', reclamo: 'Reclamar la ficha' };
export const MEDIOS_SOLICITUD = ['correo', 'whatsapp', 'formulario', 'en-persona'];
export const ESTADOS_SOLICITUD = { recibida: 'Recibida', 'en-revision': 'En revisión', aplicada: 'Aplicada', rechazada: 'Rechazada' };
const RE_ID = /^SOL-(\d{4})-(\d{3})$/;
const RE_FECHA = /^\d{4}-\d{2}-\d{2}$/;
// Cualquier cosa que parezca un correo o un teléfono en la nota se rechaza.
const RE_PERSONAL = /[\w.+-]+@[\w-]+\.[\w.]+|(?:\+?507[\s-]?)?\b\d{3,4}[\s-]?\d{4}\b/;

/**
 * @param {{solicitudes: any[]}} reg
 * @param {{fichas: Set<string>, retiradas: Set<string>, hoy: string}} o
 * @returns {string[]} errores
 */
export function validarRegistro(reg, o) {
  const errores = [];
  if (!reg || !Array.isArray(reg.solicitudes)) return ['el registro debe tener una lista «solicitudes».'];
  const ids = new Set();
  let anterior = 0;
  for (const s of reg.solicitudes) {
    const err = m => errores.push(`${s?.id ?? '(sin id)'}: ${m}`);
    const m = RE_ID.exec(s.id ?? '');
    if (!m) { err('el id debe ser SOL-AAAA-NNN.'); continue; }
    if (ids.has(s.id)) err('id repetido.');
    ids.add(s.id);
    const n = Number(m[1]) * 1000 + Number(m[2]);
    if (n <= anterior) err('los ids deben ir en orden.');
    anterior = n;
    const permitidas = new Set(['id', 'recibida', 'ficha', 'tipo', 'medio', 'estado', 'resuelta', 'nota']);
    for (const k of Object.keys(s)) if (!permitidas.has(k)) err(`campo no permitido «${k}» (el registro es público: sin datos personales).`);
    if (!RE_FECHA.test(s.recibida ?? '')) err('falta la fecha «recibida» (AAAA-MM-DD).');
    else if (s.recibida > o.hoy) err('la fecha «recibida» está en el futuro.');
    if (!o.fichas.has(s.ficha)) err(`la ficha «${s.ficha}» no existe.`);
    if (!(s.tipo in TIPOS_SOLICITUD)) err(`tipo desconocido «${s.tipo}».`);
    if (!MEDIOS_SOLICITUD.includes(s.medio)) err(`medio desconocido «${s.medio}».`);
    if (!(s.estado in ESTADOS_SOLICITUD)) err(`estado desconocido «${s.estado}».`);
    const cerrada = s.estado === 'aplicada' || s.estado === 'rechazada';
    if (cerrada && !RE_FECHA.test(s.resuelta ?? '')) err('una solicitud cerrada necesita la fecha «resuelta».');
    if (!cerrada && s.resuelta) err('solo una solicitud aplicada o rechazada lleva «resuelta».');
    if (s.resuelta && s.recibida && s.resuelta < s.recibida) err('«resuelta» es anterior a «recibida».');
    if (s.nota !== undefined && (typeof s.nota !== 'string' || s.nota.length > 160)) err('la nota es texto de 160 caracteres como mucho.');
    if (typeof s.nota === 'string' && RE_PERSONAL.test(s.nota)) err('la nota parece tener un correo o un teléfono: el registro es público.');
    if (s.tipo === 'retiro' && s.estado === 'aplicada' && !o.retiradas.has(s.ficha)) err('retiro aplicado, pero la ficha no está en «retiradas» de publico.json.');
  }
  return errores;
}

/** Siguiente id libre para el año dado. */
export function siguienteId(reg, anio) {
  const usados = reg.solicitudes.map(s => RE_ID.exec(s.id)).filter(m => m && m[1] === String(anio)).map(m => Number(m[2]));
  return `SOL-${anio}-${String((usados.length ? Math.max(...usados) : 0) + 1).padStart(3, '0')}`;
}

/** Cuántas hay por estado y cuántas siguen abiertas. */
export function resumenRegistro(reg) {
  const porEstado = Object.fromEntries(Object.keys(ESTADOS_SOLICITUD).map(e => [e, 0]));
  for (const s of reg.solicitudes) porEstado[s.estado] = (porEstado[s.estado] ?? 0) + 1;
  return { total: reg.solicitudes.length, abiertas: porEstado.recibida + porEstado['en-revision'], porEstado };
}
