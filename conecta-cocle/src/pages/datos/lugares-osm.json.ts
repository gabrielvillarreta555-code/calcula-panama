// Base derivada de OpenStreetMap que usa el sitio, publicada con la misma licencia (ODbL 1.0), como pide
// su cláusula de «compartir igual». Solo las fichas públicas: nada de negocios registrados ni ofertas.
import { fichasPublicas, fuentesPublicas, licenciaOsm } from '../../lib/comercio-datos.ts';

export function GET() {
  const cuerpo = {
    licencia: licenciaOsm.nombre,
    licenciaUrl: 'https://opendatacommons.org/licenses/odbl/1-0/',
    credito: licenciaOsm.credito,
    creditoUrl: licenciaOsm.url,
    fuentes: fuentesPublicas.map(({ id, descripcion, fecha }) => ({ id, descripcion, fecha })),
    lugares: fichasPublicas.map(({ id, nombre, etiqueta, sector, ubicacion, direccion, horario, web, actualizado }) =>
      ({ id, nombre, etiqueta, sector, ubicacion, direccion, horario, web, actualizado }))
  };
  return new Response(JSON.stringify(cuerpo, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
