// Mapa por botones (0.4): una fila de iconos arriba y, al tocar uno, el mapa muestra solo esos lugares.
// Iconos propios y sencillos (nada de logos de marcas). Los lugares vienen de los mismos datos que el
// buscador: fichas públicas del mapa (sin verificar) y, cuando existan, negocios registrados que
// autorizaron publicar su ubicación.

/** Dibujos de 24×24 (trazo), hechos para Conecta. */
export const ICONOS = {
  todo: '<circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/>',
  maiz: '<path d="M12 3c2.5 2 3.5 5 3.5 8.5S14 18 12 20c-2-2-3.5-5-3.5-8.5S9.5 5 12 3z"/><path d="M9 9h6M8.8 12h6.4M9.4 15h5.2"/><path d="M12 20c-3-1-6-3.5-7-7 3 .5 5.5 2.5 7 5M12 20c3-1 6-3.5 7-7-3 .5-5.5 2.5-7 5"/>',
  ferreteria: '<path d="M14 4l6 6-2.5 2.5-6-6z"/><path d="M11.5 6.5L4 14v3l3 3h3l7.5-7.5"/>',
  veterinaria: '<circle cx="7" cy="9" r="1.8"/><circle cx="11" cy="6" r="1.8"/><circle cx="15" cy="6.5" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M8 17c0-3 2-5.5 4.5-5.5S17 14 17 17c0 2-1.5 3-3 3-1 0-1.5-.6-2-.6s-1 .6-2 .6c-1.5 0-2-1-2-3z"/>',
  farmacia: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  super: '<path d="M3 5h2l2.2 10h10.3L20 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
  comida: '<path d="M5 13c0-4 3-7 7-7s7 3 7 7v2H5z"/><path d="M4 18h16M9 9.5l1 2M15 9.5l-1 2"/>',
  taller: '<path d="M14.5 4.5a4 4 0 0 0-4.8 5.3L4 15.5 6.5 18l5.7-5.7a4 4 0 0 0 5.3-4.8l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  celular: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17h2"/>',
  belleza: '<circle cx="7" cy="17" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M8.8 15.2L18 4M15.2 15.2L6 4"/>',
  ropa: '<path d="M9 4l3 2 3-2 5 3-2 4-2-1v10H8V10l-2 1-2-4z"/>',
  hogar: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'
};

/** Botones en el orden en que salen. Un lugar entra si su categoría está en la lista o si podría tener el producto. */
export const BOTONES = [
  { id: 'maiz', nombre: 'Maíz y agro', color: '#b7791f', productos: ['maiz'], categorias: ['agropecuarias'] },
  { id: 'ferreteria', nombre: 'Ferreterías', color: '#c2410c', categorias: ['ferreterias-y-construccion'] },
  { id: 'veterinaria', nombre: 'Veterinarias', color: '#0f766e', categorias: ['veterinarias-y-mascotas'] },
  { id: 'farmacia', nombre: 'Farmacias', color: '#be123c', categorias: ['farmacias'] },
  { id: 'super', nombre: 'Súper', color: '#1d4ed8', categorias: ['abarroterias-y-minisuper'] },
  { id: 'comida', nombre: 'Comida', color: '#a16207', categorias: ['panaderias-y-comida', 'restaurantes-y-fondas'] },
  { id: 'taller', nombre: 'Talleres', color: '#475569', categorias: ['talleres-y-autos'] },
  { id: 'celular', nombre: 'Celulares', color: '#6d28d9', categorias: ['celulares-y-tecnologia'] },
  { id: 'belleza', nombre: 'Belleza', color: '#db2777', categorias: ['belleza-y-barberias'] },
  { id: 'ropa', nombre: 'Ropa', color: '#0369a1', categorias: ['ropa-y-calzado'] },
  { id: 'hogar', nombre: 'Hogar', color: '#4d7c0f', categorias: ['servicios-del-hogar'] }
];

export function coincide(punto, boton) {
  if (!boton) return true;
  return (boton.categorias ?? []).includes(punto.categoria) || (boton.productos ?? []).some(p => punto.productos.includes(p));
}

/** El primer botón que corresponde a un lugar decide su color en el mapa. */
export function botonDe(punto) {
  return BOTONES.find(b => coincide(punto, b));
}

/**
 * Puntos para el mapa a partir de las fichas públicas visibles.
 * @param {any[]} fichas fichas públicas ya filtradas (sin reclamadas ni retiradas)
 * @param {Map<string, any>} reglas regla del mapeo por etiqueta
 */
export function puntosPublicos(fichas, reglas) {
  return fichas.filter(f => f.ubicacion).map(f => {
    const r = reglas.get(f.etiqueta);
    return {
      slug: f.slug, nombre: f.nombre, clase: r?.clase ?? '', categoria: f.categoria, productos: r?.productos ?? [],
      lat: f.ubicacion.lat, lng: f.ubicacion.lng, ruta: `lugares/${f.slug}/`, publico: true
    };
  });
}

/** Cuántos lugares tiene cada botón; los que no tienen ninguno no se muestran. */
export function contarBotones(puntos) {
  return BOTONES.map(b => ({ ...b, cuantos: puntos.filter(p => coincide(p, b)).length })).filter(b => b.cuantos > 0);
}
