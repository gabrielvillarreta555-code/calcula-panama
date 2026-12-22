// Formulario «Sube tu negocio» (0.4). El sitio es estático y no guarda nada: el formulario arma una
// solicitud que el propio negocio envía por WhatsApp o correo (o copia y pega). La solicitud lleva,
// además del resumen en palabras, la misma «hoja de alta» que usa scripts/alta-negocio.mjs, así que
// Gabriel la pega tal cual, confirma con el dueño y la da de alta. Nada se publica sin esa confirmación.

export const MARCA = 'CONECTA-ALTA-1';
export const PAGOS = ['Efectivo', 'Yappy', 'Tarjeta', 'Transferencia', 'Nequi'];
export const CAMPOS_AUTORIZABLES = ['whatsapp', 'telefono', 'ubicacion'];
const NOMBRE_CAMPO = { whatsapp: 'WhatsApp', telefono: 'teléfono', ubicacion: 'ubicación en el mapa' };

const texto = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const soloDigitos = v => String(v ?? '').replace(/\D/g, '');

/** Número panameño a formato 507XXXXXXXX (acepta 6XXX-XXXX, +507…, espacios). */
export function numeroPanama(v) {
  let d = soloDigitos(v);
  if (d.startsWith('507') && d.length > 8) d = d.slice(3);
  return d ? '507' + d : '';
}

/**
 * Convierte lo escrito en el formulario en una hoja de alta pendiente de confirmar.
 * @param {any} f campos del formulario
 * @param {{catalogo:any[], categorias:any[], sectores:any[], hoy:string, codigo:string}} o
 * @returns {{errores:string[], alta?:any}}
 */
export function armarSolicitud(f, o) {
  const errores = [];
  const err = m => errores.push(m);
  const negocio = texto(f.negocio, 80);
  if (negocio.length < 2) err('Escribe el nombre del negocio.');
  if (!o.categorias.some(c => c.slug === f.categoria)) err('Elige qué tipo de negocio es.');
  if (!o.sectores.some(s => s.slug === f.sector)) err('Elige el corregimiento donde está.');
  const vende = [];
  for (const v of Array.isArray(f.vende) ? f.vende : []) {
    const p = o.catalogo.find(x => x.id === v.producto);
    if (!p) continue;
    const precio = Number(String(v.precio ?? '').replace(',', '.').replace(/[^\d.]/g, ''));
    vende.push({
      producto: p.nombre,
      venta: ['detal', 'mayor', 'ambos'].includes(v.venta) ? v.venta : 'detal',
      ...(precio > 0 && precio < 100000 ? { precio: Math.round(precio * 100) / 100 } : {}),
      ...(texto(v.detalle, 80) ? { precioNota: texto(v.detalle, 80) } : {}),
      disponibilidad: 'habitual'
    });
  }
  if (!vende.length) err('Marca al menos una cosa que vendes o haces.');

  const campos = CAMPOS_AUTORIZABLES.filter(c => f.autoriza?.[c]);
  const whatsapp = numeroPanama(f.whatsapp);
  const telefono = numeroPanama(f.telefono);
  if (whatsapp && !/^5076\d{7}$/.test(whatsapp)) err('El WhatsApp debe ser un celular de Panamá de 8 dígitos que empieza en 6.');
  if (telefono && !/^507\d{7,8}$/.test(telefono)) err('El teléfono debe tener 7 u 8 dígitos.');
  if (campos.includes('whatsapp') && !whatsapp) err('Marcaste publicar el WhatsApp, pero no lo escribiste.');
  if (campos.includes('telefono') && !telefono) err('Marcaste publicar el teléfono, pero no lo escribiste.');
  let ubicacion;
  if (f.ubicacion && Number.isFinite(f.ubicacion.lat) && Number.isFinite(f.ubicacion.lng)) {
    ubicacion = { lat: Math.round(f.ubicacion.lat * 1e5) / 1e5, lng: Math.round(f.ubicacion.lng * 1e5) / 1e5 };
  }
  if (campos.includes('ubicacion') && !ubicacion) err('Marcaste publicar la ubicación, pero no la agregaste.');
  const quien = texto(f.quien, 80);
  if (quien.length < 2) err('Escribe tu nombre: es quien da la autorización (no se publica).');
  if (!f.acepto) err('Para enviar la solicitud, marca que eres el dueño o encargado y que autorizas lo marcado.');
  if (errores.length) return { errores };

  const horario = texto(f.dias, 60) || texto(f.horas, 60) ? [{ dias: texto(f.dias, 60) || 'Por confirmar', horas: texto(f.horas, 60) || 'Por confirmar' }] : undefined;
  const pagos = (Array.isArray(f.pagos) ? f.pagos : []).filter(p => PAGOS.includes(p));
  const alta = {
    negocio, categoria: f.categoria, sector: f.sector,
    ...(texto(f.referencia, 120) ? { referencia: texto(f.referencia, 120) } : {}),
    ...(texto(f.descripcion, 300) ? { descripcion: texto(f.descripcion, 300) } : {}),
    ...(horario ? { horario } : {}),
    ...(pagos.length ? { pagos } : {}),
    ...(f.entregas ? { entregas: true } : {}),
    // Solo viajan los datos de contacto que el negocio autorizó publicar.
    ...(campos.includes('whatsapp') ? { whatsapp } : {}),
    ...(campos.includes('telefono') ? { telefono } : {}),
    ...(campos.includes('ubicacion') ? { ubicacion } : {}),
    solicitud: { codigo: o.codigo, fecha: o.hoy, medio: 'Formulario de Conecta Coclé', autoriza: quien, ...(f.ficha ? { fichaPublica: texto(f.ficha, 40) } : {}) },
    autorizacion: { referencia: 'POR-ASIGNAR', fecha: o.hoy, campos },
    vende
  };
  return { errores, alta };
}

/** El mensaje que envía el negocio: resumen legible y, al final, la hoja de alta. */
export function mensajeSolicitud(alta, o) {
  const cat = o.categorias.find(c => c.slug === alta.categoria)?.nombre ?? alta.categoria;
  const sec = o.sectores.find(s => s.slug === alta.sector)?.nombre ?? alta.sector;
  const l = [`Hola, quiero que mi negocio aparezca en Conecta Coclé. Solicitud ${alta.solicitud.codigo}.`, '',
    `Negocio: ${alta.negocio}`, `Tipo: ${cat}`, `Dónde: ${sec}${alta.referencia ? `, ${alta.referencia}` : ''}`];
  if (alta.horario) l.push(`Horario: ${alta.horario[0].dias}, ${alta.horario[0].horas}`);
  l.push(`Vendo o hago: ${alta.vende.map(v => v.producto + (v.precio ? ` ($${v.precio.toFixed(2)}${v.precioNota ? ', ' + v.precioNota : ''})` : '')).join('; ')}`);
  if (alta.pagos) l.push(`Pagos: ${alta.pagos.join(', ')}`);
  if (alta.entregas) l.push('Hago entregas.');
  const pub = alta.autorizacion.campos.map(c => NOMBRE_CAMPO[c]);
  l.push(`Autorizo publicar: ${pub.length ? pub.join(', ') : 'ningún dato de contacto'}.`);
  l.push(`Quien autoriza: ${alta.solicitud.autoriza}. Soy el dueño o encargado y sé que puedo pedir cambios o que quiten la ficha cuando quiera.`);
  l.push('', MARCA, JSON.stringify(alta));
  return l.join('\n');
}

/** Saca la hoja de alta de un mensaje pegado (para scripts/alta-negocio.mjs). */
export function leerSolicitud(mensaje) {
  const i = String(mensaje).indexOf(MARCA);
  if (i < 0) return null;
  const resto = String(mensaje).slice(i + MARCA.length);
  const a = resto.indexOf('{');
  const b = resto.lastIndexOf('}');
  if (a < 0 || b < a) return null;
  try { return JSON.parse(resto.slice(a, b + 1)); } catch { return null; }
}
