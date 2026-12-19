export const SITIO = {
  nombre: 'Conecta Coclé',
  lema: 'Negocios de Penonomé con datos claros',
  descripcion: 'Directorio gratuito de negocios de Penonomé, Coclé: qué venden, dónde están, sus horarios y cómo escribirles por WhatsApp, con la fecha en que se actualizó cada dato.',
  responsable: 'Blue Labs',
  formRegistro: __FORM_REGISTRO__,
  formReporte: __FORM_REPORTE__,
  whatsappContacto: __WHATSAPP_CONTACTO__,
  correoContacto: __CORREO_CONTACTO__
} as const;

/** Ruta interna respetando BASE_PATH (GitHub Pages en subcarpeta). */
export function ruta(p = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpio = p.replace(/^\//, '');
  return `${base}/${limpio}`;
}
