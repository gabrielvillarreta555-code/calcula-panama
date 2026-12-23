export const SITIO = {
  nombre: 'Conecta Coclé',
  lema: 'Negocios de Penonomé con datos claros',
  descripcion: 'Encuentra dónde conseguir productos y servicios en Penonomé, Coclé: dónde está, cómo llegar, precio conocido y cuándo se comprobó cada dato.',
  responsable: 'Blue Labs',
  formRegistro: __FORM_REGISTRO__,
  formReporte: __FORM_REPORTE__,
  /** «¿Sabes dónde conseguirlo?»: aporte comunitario. Admite {q}. */
  formAporte: __FORM_APORTE__,
  /** «No encuentro lo que busco»: pedir una investigación. Admite {q}. */
  formNoEncuentro: __FORM_NO_ENCUENTRO__,
  /** «¿Es tu negocio?»: reclamar o corregir una ficha pública. Admite {id}, {nombre} y {url}. */
  formReclamar: __FORM_RECLAMAR__,
  whatsappContacto: __WHATSAPP_CONTACTO__,
  correoContacto: __CORREO_CONTACTO__
} as const;

/** Ruta interna respetando BASE_PATH (GitHub Pages en subcarpeta). */
export function ruta(p = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpio = p.replace(/^\//, '');
  return `${base}/${limpio}`;
}
