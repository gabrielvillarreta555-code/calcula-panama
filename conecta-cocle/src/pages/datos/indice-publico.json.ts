// Lugares de datos públicos para el buscador. Van aparte del HTML de la portada para que cargue rápido:
// el navegador los pide después de mostrar la página.
import { indicePublico } from '../../lib/comercio-datos.ts';

export function GET() {
  return new Response(JSON.stringify(indicePublico()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
