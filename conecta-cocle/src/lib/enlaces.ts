/** Enlace de WhatsApp con un saludo que dice de dónde viene el cliente. */
export function enlaceWhatsApp(numero: string, nombreNegocio: string): string {
  const texto = `Hola, vi ${nombreNegocio} en Conecta Coclé y quisiera hacer una consulta.`;
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

/** Enlace tel: con prefijo internacional. */
export function enlaceTelefono(numero: string): string {
  return `tel:+${numero}`;
}

/** «6000-0001» o «200-0003» para mostrar (quita el 507). */
export function telefonoLegible(numero: string): string {
  const local = numero.startsWith('507') ? numero.slice(3) : numero;
  return local.length === 8 ? `${local.slice(0, 4)}-${local.slice(4)}` : `${local.slice(0, 3)}-${local.slice(3)}`;
}

/** Enlace de Google Maps: usa el enlace dado por el negocio o construye uno con coordenadas (API de URL pública, sin clave). */
export function enlaceMaps(u: { lat?: number; lng?: number; mapsUrl?: string }): string | null {
  if (u.mapsUrl) return u.mapsUrl;
  if (typeof u.lat === 'number' && typeof u.lng === 'number') {
    return `https://www.google.com/maps/search/?api=1&query=${u.lat}%2C${u.lng}`;
  }
  return null;
}

/**
 * Enlace a un formulario externo. Admite marcadores {id}, {nombre} y {url}
 * para prellenar un Formulario de Google (por ejemplo …viewform?entry.123={id}).
 */
export function enlaceFormulario(plantilla: string, datos: { id?: string; nombre?: string; url?: string } = {}): string | null {
  if (!plantilla) return null;
  return plantilla
    .replaceAll('{id}', encodeURIComponent(datos.id ?? ''))
    .replaceAll('{nombre}', encodeURIComponent(datos.nombre ?? ''))
    .replaceAll('{url}', encodeURIComponent(datos.url ?? ''));
}
