// Lugares para el mapa por botones: nombre, tipo, categoría y punto. Sin teléfonos ni personas.
import { fichasPublicas, reglaPorEtiqueta } from '../../lib/comercio-datos.ts';
import { puntosPublicos } from '../../lib/mapa.mjs';

export function GET() {
  return new Response(JSON.stringify(puntosPublicos(fichasPublicas, reglaPorEtiqueta)), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
