// Auditoría de las fichas públicas (orden de Gabriel, 24 dic 2026). Revisa cada ficha de OpenStreetMap
// y decide si aporta información útil para indexarla en Google. No borra nada: marca problemas y deja la
// ficha visible para quien la busque en el sitio, con su aviso «sin verificar».
//
// Problemas que detecta:
//  - duplicado: mismo nombre (sin tildes ni signos) a menos de 250 m de otra ficha; se queda la que más datos tiene.
//  - mismo nombre lejos: otra ficha con el mismo nombre a más de 250 m (posible sucursal; solo aviso).
//  - posible cerrado: el nombre dice «cerrado», «antiguo», «ex …» o similar.
//  - nombre poco claro: siglas o nombres de 3 letras o menos que no dicen qué es, sin horario ni página web.
//  - contenido insuficiente: solo nombre, tipo y punto, en un tipo de negocio que por sí solo no responde
//    a una necesidad (ropa, belleza, calzado…). Una farmacia, panadería o llantera sí dice algo útil.
//  - ubicación dudosa: la dirección del mapa nombra otro corregimiento distinto al del punto.
// Cerrar un negocio de verdad o corregir su punto solo se sabe visitándolo: eso queda para las visitas.

export const DISTANCIA_DUPLICADO_M = 250;

const sinTildes = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** «Melo y Cía.» y «Melo y Cia» → «melo y cia». */
export function nombreNormal(n) {
  return sinTildes(n).replace(/\b(s\.?\s?a\.?|inc\.?|corp\.?)\s*$/g, '').replace(/[^a-z0-9#]+/g, ' ').trim();
}

/** Distancia en metros entre dos puntos {lat, lng}. */
export function distanciaM(a, b) {
  const R = 6371000, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Categorías cuyo solo tipo ya responde a una necesidad («¿dónde hay una farmacia?»). */
export const CATEGORIAS_DE_NECESIDAD = new Set(['farmacias', 'panaderias-y-comida', 'restaurantes-y-fondas', 'abarroterias-y-minisuper',
  'talleres-y-autos', 'servicios-del-hogar', 'veterinarias-y-mascotas', 'ferreterias-y-construccion', 'agropecuarias', 'celulares-y-tecnologia']);

const RE_CERRADO = /\b(cerrad[oa]|clausurad[oa]|antigu[oa]|ex[- ]|abandonad[oa]|ya no|permanently closed|closed)\b/i;

/** Cuántos datos útiles tiene una ficha (para elegir cuál queda cuando hay duplicados). */
export function riqueza(f, regla) {
  return (f.horario ? 2 : 0) + (f.direccion ? 2 : 0) + (f.web ? 2 : 0) + ((regla?.productos?.length ?? 0) > 0 ? 1 : 0) + (f.sector ? 1 : 0);
}

/**
 * @param {any[]} fichas fichas visibles (sin reclamadas ni retiradas)
 * @param {Map<string, any>} reglas regla del mapeo por etiqueta
 * @param {{slug:string,nombre:string}[]} sectores
 * @returns {Map<string, {problemas: {tipo:string, detalle:string}[], indexar: boolean, duplicadoDe?: string}>}
 */
export function auditarFichas(fichas, reglas, sectores = []) {
  const res = new Map(fichas.map(f => [f.id, { problemas: [], indexar: true }]));
  const add = (id, tipo, detalle) => res.get(id).problemas.push({ tipo, detalle });

  // Duplicados y mismos nombres
  const porNombre = new Map();
  for (const f of fichas) {
    const k = nombreNormal(f.nombre);
    if (!porNombre.has(k)) porNombre.set(k, []);
    porNombre.get(k).push(f);
  }
  for (const grupo of porNombre.values()) {
    if (grupo.length < 2) continue;
    const orden = grupo.slice().sort((a, b) => riqueza(b, reglas.get(b.etiqueta)) - riqueza(a, reglas.get(a.etiqueta)) || a.id.localeCompare(b.id));
    const quedan = [];
    for (const f of orden) {
      const cerca = quedan.find(q => distanciaM(q.ubicacion, f.ubicacion) < DISTANCIA_DUPLICADO_M);
      if (cerca) {
        add(f.id, 'duplicado', `mismo nombre que ${cerca.id} a ${Math.round(distanciaM(cerca.ubicacion, f.ubicacion))} m`);
        res.get(f.id).duplicadoDe = cerca.id;
      } else quedan.push(f);
    }
    if (quedan.length > 1) for (const f of quedan) add(f.id, 'mismo-nombre-lejos', `hay ${quedan.length} fichas «${f.nombre}» en sitios distintos (¿sucursales?)`);
  }

  for (const f of fichas) {
    const regla = reglas.get(f.etiqueta);
    if (RE_CERRADO.test(f.nombre)) add(f.id, 'posible-cerrado', `el nombre «${f.nombre}» sugiere que cerró`);
    const limpio = nombreNormal(f.nombre).replace(/[^a-z0-9]/g, '');
    if (limpio.length <= 3 && !f.horario && !f.web) add(f.id, 'nombre-poco-claro', `«${f.nombre}» no dice qué es`);
    if (!(regla?.productos?.length) && !f.horario && !f.direccion && !f.web && !CATEGORIAS_DE_NECESIDAD.has(f.categoria)) add(f.id, 'contenido-insuficiente', 'solo tiene nombre, tipo y punto en el mapa');
    if (f.direccion && f.sector) {
      const dir = sinTildes(f.direccion);
      const otro = sectores.find(s => s.slug !== f.sector && s.nombre && dir.includes(sinTildes(s.nombre).replace(/\s*\(.*\)$/, '')) && sinTildes(s.nombre).length > 3);
      const propio = sectores.find(s => s.slug === f.sector);
      if (otro && !(propio && dir.includes(sinTildes(propio.nombre).replace(/\s*\(.*\)$/, '')))) add(f.id, 'ubicacion-dudosa', `la dirección dice «${otro.nombre}» pero el punto cae en otro corregimiento`);
    }
  }

  const NO_INDEXAR = new Set(['duplicado', 'posible-cerrado', 'nombre-poco-claro', 'contenido-insuficiente', 'ubicacion-dudosa']);
  for (const r of res.values()) r.indexar = !r.problemas.some(p => NO_INDEXAR.has(p.tipo));
  return res;
}

/** Resumen por tipo de problema. */
export function resumenAuditoria(aud) {
  const tipos = {};
  let indexables = 0;
  for (const r of aud.values()) {
    if (r.indexar) indexables++;
    for (const p of r.problemas) tipos[p.tipo] = (tipos[p.tipo] ?? 0) + 1;
  }
  return { total: aud.size, indexables, sinIndexar: aud.size - indexables, tipos };
}
