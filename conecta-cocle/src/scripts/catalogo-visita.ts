// Catálogo mínimo para la plantilla de visita (solo id y nombre).
import datos from '../data/comercio/catalogo.json';
export const catalogo: { id: string; nombre: string }[] = datos.map(p => ({ id: p.id, nombre: p.nombre }));
