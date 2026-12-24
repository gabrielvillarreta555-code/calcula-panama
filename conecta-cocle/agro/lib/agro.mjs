// Conecta Agro (BLS-CC-AGRO-001): reglas del prototipo, sin dependencias.
// Se usa igual en las pruebas (node --test) y dentro de la página del prototipo,
// donde scripts/armar-prototipo.mjs lo copia tal cual quitando las palabras «export».
//
// Este archivo NO publica nada y no forma parte de la compilación de Conecta Coclé.

export const DISTRITOS = ['Penonomé', 'Antón', 'La Pintada', 'Natá', 'Aguadulce', 'Olá'];

export const TIPOS_COMPRADOR = {
  fonda: 'Fonda',
  restaurante: 'Restaurante',
  supermercado: 'Supermercado o minisúper',
  comerciante: 'Comerciante o revendedor',
  mayorista: 'Compra al por mayor',
  hogar: 'Casa o familia',
  productor: 'Productor que necesita insumos'
};

export const ENTREGAS = {
  finca: 'Se recoge en la finca',
  punto: 'Se lleva a un punto acordado',
  mercado: 'Se entrega en el mercado de Penonomé',
  transporte: 'Se manda con transportista'
};

export const UNIDADES = {
  quintal: 'quintal',
  saco: 'saco',
  ciento: 'ciento',
  libra: 'libra',
  docena: 'docena',
  cubeta: 'cubeta (30 huevos)',
  botella: 'botella',
  galon: 'galón',
  unidad: 'unidad',
  cabeza: 'cabeza',
  racimo: 'racimo',
  caja: 'caja',
  viaje: 'viaje'
};

export const PLURALES = {
  quintal: 'quintales', saco: 'sacos', ciento: 'cientos', libra: 'libras', docena: 'docenas', cubeta: 'cubetas (de 30 huevos)',
  botella: 'botellas', galon: 'galones', unidad: 'unidades', cabeza: 'cabezas', racimo: 'racimos', caja: 'cajas', viaje: 'viajes'
};

export function cantidadTexto(n, unidad) {
  return `${n} ${Number(n) === 1 ? (UNIDADES[unidad] ?? unidad) : (PLURALES[unidad] ?? unidad)}`;
}

// Catálogo inicial. «dias» es cuántos días vive una publicación sin que el productor la confirme:
// lo perecedero caduca rápido para no mostrar mercancía que ya se vendió o se dañó.
export const CATALOGO = [
  { id: 'maiz-nuevo', nombre: 'Maíz nuevo (mazorca)', grupo: 'granos', unidades: ['ciento', 'unidad', 'saco'], dias: 3, sinonimos: ['maiz nuevo', 'mazorca', 'mazorcas', 'elote', 'maiz tierno', 'chocolo'] },
  { id: 'maiz-seco', nombre: 'Maíz seco en grano', grupo: 'granos', unidades: ['quintal', 'saco', 'libra'], dias: 21, sinonimos: ['maiz seco', 'maiz', 'grano', 'maiz en grano', 'maiz para gallinas', 'maiz pilado'] },
  { id: 'arroz', nombre: 'Arroz en cáscara', grupo: 'granos', unidades: ['quintal', 'saco'], dias: 21, sinonimos: ['arroz', 'arroz en cascara', 'arroz chino'] },
  { id: 'frijol', nombre: 'Frijol y guandú', grupo: 'granos', unidades: ['quintal', 'libra'], dias: 14, sinonimos: ['frijol', 'frijoles', 'poroto', 'guandu', 'guandú', 'chiricano'] },
  { id: 'yuca', nombre: 'Yuca', grupo: 'raices', unidades: ['quintal', 'saco', 'libra'], dias: 5, sinonimos: ['yuca', 'yucas'] },
  { id: 'name', nombre: 'Ñame', grupo: 'raices', unidades: ['quintal', 'saco', 'libra'], dias: 14, sinonimos: ['name', 'ñame', 'ñame diamante', 'name baboso'] },
  { id: 'otoe', nombre: 'Otoe', grupo: 'raices', unidades: ['quintal', 'saco', 'libra'], dias: 10, sinonimos: ['otoe', 'otoes', 'malanga'] },
  { id: 'naranja', nombre: 'Naranja', grupo: 'frutas', unidades: ['ciento', 'saco'], dias: 7, sinonimos: ['naranja', 'naranjas', 'naranja de jugo', 'churuquita'] },
  { id: 'platano', nombre: 'Plátano y guineo', grupo: 'frutas', unidades: ['ciento', 'racimo'], dias: 6, sinonimos: ['platano', 'plátanos', 'guineo', 'guineos', 'banano', 'chira'] },
  { id: 'frutas', nombre: 'Otras frutas', grupo: 'frutas', unidades: ['ciento', 'unidad', 'caja', 'libra'], dias: 5, sinonimos: ['mango', 'mangos', 'pina', 'piña', 'papaya', 'sandia', 'sandía', 'melon', 'aguacate', 'guanabana', 'maracuya', 'fruta', 'frutas'] },
  { id: 'hortalizas', nombre: 'Legumbres y hortalizas', grupo: 'hortalizas', unidades: ['libra', 'caja', 'saco', 'quintal'], dias: 4, sinonimos: ['tomate', 'aji', 'ají', 'pimenton', 'cebolla', 'zapallo', 'pepino', 'culantro', 'lechuga', 'repollo', 'habichuela', 'legumbres', 'verduras', 'hortalizas'] },
  { id: 'huevos', nombre: 'Huevos', grupo: 'aves', unidades: ['cubeta', 'docena'], dias: 7, sinonimos: ['huevo', 'huevos', 'huevos de patio', 'huevos de gallina', 'cubeta de huevos'] },
  { id: 'aves', nombre: 'Gallinas, pollos y patos', grupo: 'aves', unidades: ['unidad', 'libra'], dias: 7, sinonimos: ['gallina', 'gallinas', 'pollo', 'pollos', 'gallina de patio', 'pato', 'patos', 'pavo', 'aves'] },
  { id: 'leche', nombre: 'Leche fresca', grupo: 'leche', unidades: ['botella', 'galon'], dias: 2, sinonimos: ['leche', 'leche de vaca', 'leche fresca', 'leche cruda'] },
  { id: 'queso', nombre: 'Queso y derivados', grupo: 'leche', unidades: ['libra', 'unidad'], dias: 5, sinonimos: ['queso', 'queso blanco', 'queso prensado', 'cuajada', 'mantequilla', 'suero', 'nata'] },
  { id: 'ganado', nombre: 'Ganado vacuno', grupo: 'ganado', unidades: ['cabeza'], dias: 15, sinonimos: ['ganado', 'novillo', 'novillos', 'vaca', 'vacas', 'ternero', 'terneros', 'toro', 'reses', 'res'] },
  { id: 'cerdos-ovejas', nombre: 'Cerdos, ovejas y cabras', grupo: 'ganado', unidades: ['cabeza', 'libra'], dias: 15, sinonimos: ['cerdo', 'cerdos', 'puerco', 'puercos', 'oveja', 'ovejas', 'chivo', 'cabra', 'cabras', 'carnero'] },
  { id: 'semillas', nombre: 'Semillas para sembrar', grupo: 'insumos', unidades: ['libra', 'saco', 'unidad'], dias: 30, sinonimos: ['semilla', 'semillas', 'semilla de maiz', 'semilla de arroz', 'plantones', 'semilla criolla'] },
  { id: 'fertilizantes', nombre: 'Abonos y fertilizantes', grupo: 'insumos', unidades: ['saco', 'quintal'], dias: 30, sinonimos: ['abono', 'abonos', 'fertilizante', 'fertilizantes', 'urea', '12-24-12', 'gallinaza', 'abono organico'] },
  { id: 'herramientas', nombre: 'Herramientas agrícolas', grupo: 'insumos', unidades: ['unidad'], dias: 30, sinonimos: ['herramienta', 'herramientas', 'machete', 'coa', 'bomba de mochila', 'fumigadora', 'pala', 'carretilla', 'alambre de puas', 'motoguadana'] },
  { id: 'transporte', nombre: 'Transporte de carga', grupo: 'servicios', unidades: ['viaje', 'quintal'], dias: 7, sinonimos: ['transporte', 'flete', 'fletes', 'camion', 'camión', 'pickup', 'carga', 'llevar mercancia', 'acarreo', 'transportista'] }
];

export const GRUPOS = {
  granos: 'Granos', raices: 'Yuca, ñame y otoe', frutas: 'Frutas', hortalizas: 'Legumbres y hortalizas',
  aves: 'Huevos y aves', leche: 'Leche y queso', ganado: 'Ganado', insumos: 'Semillas, abonos y herramientas', servicios: 'Transporte'
};

const DIA = 24 * 3600 * 1000;

export function normalizar(texto) {
  return String(texto ?? '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 -]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Fechas como texto AAAA-MM-DD (día en Panamá). Se trabaja en UTC para que las cuentas no dependan del teléfono.
function aFecha(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto ?? '')) throw new Error(`Fecha inválida: ${texto}`);
  return new Date(`${texto}T00:00:00Z`);
}
function aTexto(fecha) { return fecha.toISOString().slice(0, 10); }
export function sumarDias(texto, dias) { return aTexto(new Date(aFecha(texto).getTime() + dias * DIA)); }
export function diasEntre(desde, hasta) { return Math.round((aFecha(hasta) - aFecha(desde)) / DIA); }

export function producto(id) { return CATALOGO.find(p => p.id === id); }

// Una publicación caduca lo que pase primero: la fecha que dio el productor o los días del producto
// contados desde la última vez que la confirmó. Así una oferta de leche no sigue en pantalla una semana después.
export function caducidad(pub) {
  const p = producto(pub.producto);
  if (!p) throw new Error(`Producto desconocido: ${pub.producto}`);
  const porProducto = sumarDias(pub.actualizado, p.dias);
  if (!pub.hasta) return porProducto;
  return pub.hasta < porProducto ? pub.hasta : porProducto;
}

export function estado(pub, hoy) {
  if (pub.estado === 'vendida' || pub.estado === 'resuelta') return pub.estado;
  if (pub.estado === 'pausada') return 'pausada';
  if (pub.desde && hoy < pub.desde) return 'proxima';
  return hoy > caducidad(pub) ? 'caducada' : 'activa';
}

export function visibles(lista, hoy) {
  return lista.filter(p => ['activa', 'proxima'].includes(estado(p, hoy)));
}

// Confirmar una publicación («SIGUE» por WhatsApp) solo mueve la fecha de actualización.
export function confirmar(pub, hoy) { return { ...pub, actualizado: hoy, estado: 'activa' }; }

export function textoCaducidad(pub, hoy) {
  const fin = caducidad(pub);
  const quedan = diasEntre(hoy, fin);
  const hace = diasEntre(pub.actualizado, hoy);
  const actualizado = hace <= 0 ? 'Actualizado hoy' : hace === 1 ? 'Actualizado ayer' : `Actualizado hace ${hace} días`;
  const vence = quedan < 0 ? 'ya venció' : quedan === 0 ? 'vence hoy' : quedan === 1 ? 'vence mañana' : `vence en ${quedan} días`;
  return `${actualizado} · ${vence}`;
}

// Búsqueda por palabras cotidianas: «maiz nuevo en Toabre», «necesito huevos para fonda», «flete a Penonome».
export function interpretar(consulta) {
  const q = ` ${normalizar(consulta)} `;
  const productos = [];
  for (const p of CATALOGO) {
    let mejor = 0;
    for (const s of [p.nombre, ...p.sinonimos]) {
      const n = normalizar(s);
      if (n && q.includes(` ${n} `)) mejor = Math.max(mejor, n.length);
    }
    if (mejor) productos.push({ id: p.id, peso: mejor });
  }
  productos.sort((a, b) => b.peso - a.peso);
  // «maíz nuevo» también contiene «maíz»: si hay un sinónimo más largo dentro del mismo grupo de granos, gana ese.
  const ids = productos.map(p => p.id);
  if (ids.includes('maiz-nuevo') && ids.includes('maiz-seco') && !/ seco /.test(q)) ids.splice(ids.indexOf('maiz-seco'), 1);
  const distrito = DISTRITOS.find(d => q.includes(` ${normalizar(d)} `)) ?? null;
  const vende = / (vendo|vender|tengo|ofrezco|me sobra|me sobro) /.test(q);
  const busca = / (compro|comprar|busco|necesito|donde|quien vende|consigo|ocupo) /.test(q);
  return { productos: ids, distrito, intencion: vende && !busca ? 'vender' : busca && !vende ? 'comprar' : null, texto: q.trim() };
}

export function buscar({ ofertas, solicitudes, productores }, consulta, { hoy, distrito, tipo } = {}) {
  const i = interpretar(consulta);
  const d = distrito || i.distrito;
  const quiere = tipo || (i.intencion === 'vender' ? 'solicitudes' : i.intencion === 'comprar' ? 'ofertas' : 'todo');
  const casa = pub => {
    if (i.productos.length && !i.productos.includes(pub.producto)) return false;
    if (!i.productos.length && i.texto) {
      const extra = normalizar(`${producto(pub.producto)?.nombre} ${pub.detalle ?? ''} ${pub.corregimiento ?? ''}`);
      const palabras = i.texto.split(' ').filter(w => w.length > 3 && !['donde', 'necesito', 'busco', 'quien', 'vende', 'compro'].includes(w));
      if (palabras.length && !palabras.some(w => extra.includes(w))) return false;
    }
    return !d || pub.distrito === d;
  };
  const ordenar = lista => lista.sort((a, b) => (b.actualizado > a.actualizado ? 1 : b.actualizado < a.actualizado ? -1 : 0));
  return {
    interpretacion: { ...i, distrito: d, tipo: quiere },
    ofertas: quiere === 'solicitudes' ? [] : ordenar(visibles(ofertas, hoy).filter(casa)),
    solicitudes: quiere === 'ofertas' ? [] : ordenar(visibles(solicitudes, hoy).filter(casa)),
    productores: productores.filter(p => (!d || p.distrito === d) && (!i.productos.length || p.productos.some(x => i.productos.includes(x))))
  };
}

// Coincidencias: para cada oferta activa, las solicitudes activas del mismo producto y unidad.
// Primero las del mismo distrito. Es lo que permitiría avisar «alguien busca lo que tienes».
export function coincidencias(ofertas, solicitudes, hoy) {
  const s = visibles(solicitudes, hoy);
  return visibles(ofertas, hoy).map(o => ({
    oferta: o.id,
    solicitudes: s.filter(x => x.producto === o.producto && x.unidad === o.unidad)
      .sort((a, b) => Number(b.distrito === o.distrito) - Number(a.distrito === o.distrito))
      .map(x => x.id)
  })).filter(c => c.solicitudes.length);
}

// Mensaje de WhatsApp que el comprador manda al productor (o al revés). En el prototipo nunca se abre WhatsApp:
// los números son ficticios y solo se muestra el texto.
export function mensajeContacto(pub, tipoPub) {
  const p = producto(pub.producto);
  const cant = cantidadTexto(pub.cantidad, pub.unidad);
  if (tipoPub === 'oferta') return `Hola, vi en Conecta Agro su ${p.nombre.toLowerCase()} (${cant}) en ${pub.corregimiento}, ${pub.distrito}. ¿Todavía lo tiene disponible? Ref. ${pub.id}`;
  return `Hola, vi en Conecta Agro que busca ${p.nombre.toLowerCase()} (${cant}) para ${pub.lugar ?? pub.distrito}. Yo puedo venderle. Ref. ${pub.id}`;
}

// Registro asistido: la persona responde cuatro preguntas (en persona o por WhatsApp) y sale el mensaje
// que el equipo de Conecta revisa antes de publicar. Nada se publica sin «autorizo».
export function mensajeRegistro({ rol, producto: prod, cantidad, unidad, distrito, corregimiento, entrega, precio, nombre }) {
  const p = producto(prod);
  const errores = [];
  if (!['vendo', 'busco'].includes(rol)) errores.push('Falta decir si vende o busca.');
  if (!p) errores.push('Falta el producto.');
  if (!(Number(cantidad) > 0)) errores.push('Falta la cantidad.');
  if (p && !p.unidades.includes(unidad)) errores.push(`Para ${p.nombre.toLowerCase()} la unidad debe ser: ${p.unidades.map(u => UNIDADES[u]).join(', ')}.`);
  if (!DISTRITOS.includes(distrito)) errores.push('Falta el distrito.');
  if (errores.length) return { errores, texto: '' };
  const lineas = [
    'CONECTA-AGRO-1',
    `${rol === 'vendo' ? 'VENDO' : 'BUSCO'}: ${p.nombre}`,
    `Cantidad: ${cantidadTexto(Number(cantidad), unidad)}`,
    `Lugar: ${corregimiento ? corregimiento + ', ' : ''}${distrito}`,
    `Entrega: ${(entrega ?? []).map(e => ENTREGAS[e]).join('; ') || 'a conversar'}`,
    `Precio: ${precio ? 'B/. ' + Number(precio).toFixed(2) + ' por ' + UNIDADES[unidad] : 'a conversar'}`,
    `Nombre para mostrar: ${nombre || '(sin nombre)'}`,
    '',
    'Para publicarlo responde AUTORIZO. Puedes borrarlo cuando quieras respondiendo BORRAR.'
  ];
  return { errores: [], texto: lineas.join('\n') };
}

const TEL_FICTICIO = /^5070000\d{4}$/;

// Reglas de los datos. En el prototipo todo debe ser ficticio; en producción (futura) la regla cambia:
// teléfono real solo con autorización escrita registrada (código AUT-…), igual que en Conecta Coclé.
export function validar(datos, { hoy, modo = 'prueba' } = {}) {
  const errores = [];
  const ids = new Set();
  const prod = new Set(CATALOGO.map(p => p.id));
  const productores = new Map((datos.productores ?? []).map(p => [p.id, p]));
  const revisarId = (x, donde) => {
    if (!x.id) errores.push(`${donde}: falta id`);
    else if (ids.has(x.id)) errores.push(`${donde}: id repetido ${x.id}`);
    ids.add(x.id);
  };
  const revisarContacto = (x, donde) => {
    const c = x.contacto ?? {};
    if (modo === 'prueba') {
      if (x.ficticio !== true) errores.push(`${donde} ${x.id}: en el prototipo todo debe llevar ficticio: true`);
      if (c.whatsapp && !TEL_FICTICIO.test(c.whatsapp)) errores.push(`${donde} ${x.id}: el WhatsApp debe ser ficticio (5070000xxxx)`);
    } else if (c.whatsapp && !/^AUT-\d{8}-\d{3}$/.test(c.autorizacion ?? '')) {
      errores.push(`${donde} ${x.id}: un teléfono solo se muestra con autorización registrada (AUT-AAAAMMDD-NNN)`);
    }
  };
  for (const p of datos.productores ?? []) {
    revisarId(p, 'productor');
    revisarContacto(p, 'productor');
    if (!DISTRITOS.includes(p.distrito)) errores.push(`productor ${p.id}: distrito desconocido ${p.distrito}`);
    for (const x of p.productos ?? []) if (!prod.has(x)) errores.push(`productor ${p.id}: producto desconocido ${x}`);
    if (p.ubicacionPrivada) errores.push(`productor ${p.id}: la ubicación exacta de la finca no se guarda en datos públicos`);
  }
  const revisarPub = (x, donde) => {
    revisarId(x, donde);
    const p = producto(x.producto);
    if (!p) { errores.push(`${donde} ${x.id}: producto desconocido ${x.producto}`); return; }
    if (!p.unidades.includes(x.unidad)) errores.push(`${donde} ${x.id}: unidad ${x.unidad} no sirve para ${p.id}`);
    if (!(x.cantidad > 0)) errores.push(`${donde} ${x.id}: cantidad inválida`);
    if (!DISTRITOS.includes(x.distrito)) errores.push(`${donde} ${x.id}: distrito desconocido ${x.distrito}`);
    if (x.precio != null && !(x.precio > 0)) errores.push(`${donde} ${x.id}: el precio, si se pone, debe ser mayor que cero`);
    if (!x.actualizado) errores.push(`${donde} ${x.id}: falta fecha de actualización`);
    else if (hoy && x.actualizado > hoy) errores.push(`${donde} ${x.id}: fecha de actualización en el futuro`);
    if (!(x.entrega ?? []).length) errores.push(`${donde} ${x.id}: falta modalidad de entrega`);
    for (const e of x.entrega ?? []) if (!ENTREGAS[e]) errores.push(`${donde} ${x.id}: entrega desconocida ${e}`);
    if (x.contactoAutorizado !== true) errores.push(`${donde} ${x.id}: sin contacto autorizado no se publica`);
  };
  for (const o of datos.ofertas ?? []) {
    revisarPub(o, 'oferta');
    if (!productores.has(o.productor)) errores.push(`oferta ${o.id}: productor ${o.productor} no existe`);
    if (modo === 'prueba' && o.ficticio !== true) errores.push(`oferta ${o.id}: debe llevar ficticio: true`);
  }
  for (const s of datos.solicitudes ?? []) {
    revisarPub(s, 'solicitud');
    if (!TIPOS_COMPRADOR[s.comprador]) errores.push(`solicitud ${s.id}: tipo de comprador desconocido ${s.comprador}`);
    if (modo === 'prueba' && s.ficticio !== true) errores.push(`solicitud ${s.id}: debe llevar ficticio: true`);
    revisarContacto(s, 'solicitud');
  }
  return errores;
}
