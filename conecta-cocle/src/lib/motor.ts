// Motor de búsqueda por necesidades (BLS-CC-003, sección 2). Corre en el navegador, sin servicios externos.
// Entiende preguntas completas («¿dónde puedo reparar una nevera?»), sinónimos, plurales, errores de
// ortografía comunes, venta al por mayor, unidades y sectores. Nunca inventa resultados: solo ordena lo
// que hay en el índice.

export type Evidencia = 'comprobado-presencial' | 'confirmado-propietario' | 'publicado-establecimiento' | 'comunidad-revisado' | 'pendiente' | 'desactualizado';

export interface OfertaIndice {
  id: string;
  est: string;              // slug del establecimiento
  estNombre: string;
  relacion: 'registrado' | 'referencia';
  sector: string;
  sectorNombre: string;
  lugar?: string;           // slug del lugar (mercado, plaza…)
  lugarNombre?: string;
  lugarTipo?: string;
  donde: string;            // lugar · planta · pasillo · local · referencias
  comoLlegar?: string;
  mapa?: string;
  horario?: string;
  venta: 'detal' | 'mayor' | 'ambos';
  unidad: string;
  precio?: number;
  precioNota?: string;
  minimo?: string;
  disponibilidad: string;
  comprobado: string;
  evidencia: Evidencia;     // ya calculada con la fecha de compilación; el navegador la recalcula
  fuentes: string[];        // descripciones de las fuentes
}

export interface ProductoIndice {
  id: string;
  slug: string;
  nombre: string;
  tipo: 'producto' | 'servicio';
  rubro: string;
  rubroNombre: string;
  terminos: string[];       // nombre, sinónimos, rubro y etiquetas, ya normalizados
  etiquetas: string[];
  ruta?: string;            // página propia, si existe
  ofertas: OfertaIndice[];
}

export interface EstablecimientoIndice { slug: string; nombre: string; sector?: string; categoria: string; relacion: 'registrado' | 'referencia' | 'publico'; ruta?: string }

/** Lugar tomado de datos públicos (OpenStreetMap): sin verificar. Lo que «podría tener» sale del tipo de tienda. */
export interface FichaPublicaIndice {
  slug: string;
  nombre: string;
  clase: string;            // «Agropecuaria o tienda agrícola»
  sector?: string;
  sectorNombre?: string;
  productos: string[];      // ids del catálogo que ese tipo de tienda suele vender (sin confirmar)
  donde?: string;
  mapa: string;
  horario?: string;
  actualizado: string;
}

/** Precio oficial de referencia (no es el precio de una tienda). */
export interface PrecioOficialIndice {
  producto: string;
  texto: string;            // «$26.92 por quintal»
  descripcion: string;
  naturaleza: string;       // «Precio pagado al productor»
  ambito: string;
  periodo: string;
  organismo: string;
  url: string;
}

export interface Indice {
  productos: ProductoIndice[];
  establecimientos: EstablecimientoIndice[];
  sectores: { slug: string; nombre: string }[];
  publicos: FichaPublicaIndice[];
  precios: PrecioOficialIndice[];
}

// ---------- Normalización ----------

/** Minúsculas, sin tildes, ñ → n, solo letras y números. */
export function normalizar(t: string): string {
  return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

/** Singular aproximado: hamacas → hamaca, motores → motor, llaves → llave, maices → maiz. */
export function raiz(p: string): string {
  if (p.length <= 3) return p;
  if (/ces$/.test(p) && p.length > 5) return p.slice(0, -3) + 'z';
  if (/[rlndj]es$/.test(p) && p.length > 5) return p.slice(0, -2);
  if (/s$/.test(p) && !/ss$/.test(p)) return p.slice(0, -1);
  return p;
}

/** Clave fonética para errores comunes del español: b/v, s/z/c, ll/y, h muda, k/qu/c, letras dobles. */
export function fonetica(p: string): string {
  return p
    .replace(/ch/g, '§')
    .replace(/h/g, '')
    .replace(/§/g, 'ch')
    .replace(/qu([ei])/g, 'k$1')
    .replace(/c([ei])/g, 's$1')
    .replace(/c/g, 'k')
    .replace(/z/g, 's')
    .replace(/v/g, 'b')
    .replace(/ll/g, 'y')
    .replace(/x/g, 'ks')
    .replace(/(.)\1+/g, '$1');
}

/** Distancia de Damerau-Levenshtein con tope (sale temprano si se pasa). */
export function distancia(a: string, b: string, tope = 2): number {
  if (Math.abs(a.length - b.length) > tope) return tope + 1;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) {
    let minFila = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, d[i - 2]![j - 2]! + 1);
      d[i]![j] = v;
      if (v < minFila) minFila = v;
    }
    if (minFila > tope) return tope + 1;
  }
  return d[a.length]![b.length]!;
}

// Palabras que no dicen qué se busca: «¿dónde puedo comprar…?», «en Penonomé», artículos.
const VACIAS = new Set(('donde adonde puedo puede pueden podria se comprar compro compra venden vende venta vendan consigo conseguir consiguen ' +
  'hay encuentro encontrar busco buscar necesito quiero ocupo en de del la el los las lo un una unos unas por para a al y o u que ' +
  'me mi mis cerca penonome cocle panama hacer hacen sacar tienda tiendas negocio negocios lugar lugares algun alguna alguien ' +
  'producto productos cosa cosas aqui alli venda vendo como cual cuanto cuesta precio precios favor sitio ' +
  // Calificativos que no cambian qué se busca («buen maíz», «el mejor cerrajero»): el orden ya pone primero lo mejor comprobado.
  'buen bueno buena buenos buenas mejor mejore mejores calidad cercano cercana rapido rapida confiable ' +
  'quien quienes tiene tienen tengan tenga').split(' '));

// Grupos de sinónimos generales (los propios de cada producto viven en el catálogo).
const GRUPOS: string[][] = [
  ['reparar', 'reparacion', 'arreglar', 'arreglo', 'componer', 'tecnico', 'reparan', 'arreglan'],
  ['economico', 'barato', 'baratos', 'economica', 'buen precio', 'oferta'],
  ['copia', 'copias', 'duplicado', 'duplicar', 'sacar copia'],
  ['moto', 'motos', 'motocicleta', 'motor'],
  ['carro', 'auto', 'automovil', 'vehiculo', 'carros'],
  ['nevera', 'refrigeradora', 'refri', 'congelador', 'freezer'],
  ['celular', 'telefono', 'movil', 'cel'],
  ['instalar', 'instalacion', 'montar'],
  ['madera', 'tablas', 'reglas', 'cuartones', 'aserradero'],
  ['hamaca', 'chinchorro']
];
const SINONIMO = new Map<string, string[]>();
for (const g of GRUPOS) for (const w of g) SINONIMO.set(raiz(normalizar(w)), g.map(x => raiz(normalizar(x))));

export interface Consulta {
  texto: string;
  palabras: string[];        // palabras que describen la necesidad
  mayor: boolean;            // «al por mayor», «mayorista», «distribuidor»…
  detal: boolean;
  unidad?: string;           // «por quintal», «por libra», «por medida»…
  sector?: string;           // corregimiento nombrado
  mercado: boolean;          // «en el mercado»
}

const UNIDAD_FRASE: [RegExp, string][] = [
  [/\bpor (quintal|quintales)\b/, 'quintal'], [/\bpor (libra|libras)\b/, 'libra'], [/\bpor (saco|sacos)\b/, 'saco'],
  [/\bpor (caja|cajas)\b/, 'caja'], [/\bpor (paquete|paquetes)\b/, 'paquete'], [/\bpor (kilo|kilos|kilogramo|kilogramos)\b/, 'kilogramo'],
  [/\b(por|a la) medida\b/, 'medida'], [/\bpor (unidad|unidades)\b/, 'unidad']
];

/** Entiende la pregunta: separa intención (mayor, unidad, sector, mercado) de lo que se busca. */
export function interpretar(texto: string, sectores: { slug: string; nombre: string }[] = []): Consulta {
  let t = ` ${normalizar(texto)} `;
  const mayor = /\b(al por mayor|por mayor|mayorista|mayoristas|mayoreo|distribuidor|distribuidora|distribuidores|al granel)\b/.test(t);
  t = t.replace(/\b(al por mayor|por mayor|mayoreo|al granel)\b/g, ' ');
  const detal = /\b(al detal|al detalle|al menudeo)\b/.test(t);
  t = t.replace(/\b(al detal|al detalle|al menudeo)\b/g, ' ');
  let unidad: string | undefined;
  for (const [re, u] of UNIDAD_FRASE) if (re.test(t)) { unidad = u; t = t.replace(re, u === 'medida' ? ' medida ' : ' '); }
  let sector: string | undefined;
  for (const s of sectores) {
    const n = normalizar(s.nombre.replace(/\(cabecera\)/, ''));
    if (n && n !== 'penonome' && new RegExp(`\\b${n}\\b`).test(t)) { sector = s.slug; t = t.replace(new RegExp(`\\b${n}\\b`), ' '); }
  }
  const mercado = /\bmercado(s)?\b/.test(t);
  t = t.replace(/\bmercados?\b/g, ' ');
  // Los números sueltos son medidas («varilla de 3/8», «bloque de 6»): no deciden qué producto es.
  const palabras = t.split(' ').filter(Boolean).map(raiz).filter(w => !VACIAS.has(w) && !/^\d+$/.test(w) && !(mayor && /^(mayorista|distribuidor|distribuidora)$/.test(w)));
  return { texto, palabras, mayor, detal, ...(unidad ? { unidad } : {}), ...(sector ? { sector } : {}), mercado };
}

// ---------- Coincidencias ----------

interface Coincidencia { peso: number; exacta: boolean }

/** ¿Qué tan bien coincide una palabra de la consulta con una palabra del índice? */
export function coincide(q: string, w: string): Coincidencia | null {
  if (q === w) return { peso: 1, exacta: true };
  if (q.length >= 3 && w.startsWith(q)) return { peso: 0.85, exacta: false };
  if (q.length >= 5 && q.startsWith(w) && w.length >= 4) return { peso: 0.8, exacta: false };
  if (q.length >= 4 && fonetica(q) === fonetica(w)) return { peso: 0.8, exacta: false };
  const tope = q.length >= 8 ? 2 : q.length >= 4 ? 1 : 0;
  if (tope && distancia(q, w, tope) <= tope) return { peso: 0.65, exacta: false };
  if (tope && distancia(fonetica(q), fonetica(w), tope) <= tope) return { peso: 0.6, exacta: false };
  return null;
}

function variantes(q: string): string[] {
  return SINONIMO.get(q) ?? [q];
}

/** Puntúa un producto: todas las palabras de la consulta deben coincidir con algún término. */
export function puntuarProducto(p: ProductoIndice, palabras: string[]): number {
  if (palabras.length === 0) return 0;
  const nombre = new Set(normalizar(p.nombre).split(' ').map(raiz));
  const terminos = new Set(p.terminos.flatMap(t => t.split(' ')));
  let total = 0;
  for (const q of palabras) {
    let mejor = 0;
    for (const v of variantes(q)) {
      const factor = v === q ? 1 : 0.9;
      for (const w of nombre) { const c = coincide(v, w); if (c) mejor = Math.max(mejor, 3 * c.peso * factor); }
      for (const w of terminos) { const c = coincide(v, w); if (c) mejor = Math.max(mejor, 2 * c.peso * factor); }
    }
    if (mejor === 0) return 0;
    total += mejor;
  }
  // Entre productos que coinciden, gana el que la consulta describe más completo («maíz» → «Maíz en grano»
  // antes que «Semilla de maíz híbrido»).
  const propias = [...nombre].filter(w => !VACIAS.has(w));
  const cubiertas = propias.filter(w => palabras.some(q => variantes(q).some(v => coincide(v, w)))).length;
  return total / palabras.length + 0.3 * (cubiertas / Math.max(1, propias.length));
}

const PESO_EVIDENCIA: Record<Evidencia, number> = {
  'comprobado-presencial': 5, 'confirmado-propietario': 4, 'publicado-establecimiento': 3, 'comunidad-revisado': 2, 'pendiente': 0, 'desactualizado': 1
};

/** Ordena las ofertas: lo mejor comprobado y más reciente primero; luego unidad pedida y precio. */
export function ordenarOfertas(ofertas: OfertaIndice[], c: Consulta): OfertaIndice[] {
  return [...ofertas].sort((a, b) =>
    PESO_EVIDENCIA[b.evidencia] - PESO_EVIDENCIA[a.evidencia] ||
    Number(b.unidad === c.unidad) - Number(a.unidad === c.unidad) ||
    b.comprobado.localeCompare(a.comprobado) ||
    (a.precio ?? Infinity) - (b.precio ?? Infinity) ||
    a.estNombre.localeCompare(b.estNombre, 'es'));
}

export interface ResultadoProducto { producto: ProductoIndice; puntaje: number; ofertas: OfertaIndice[]; filtradas: number }
export interface Resultado {
  consulta: Consulta;
  productos: ResultadoProducto[];
  establecimientos: EstablecimientoIndice[];
  sugerencias: string[];     // «¿Quisiste decir…?» cuando no hay nada
  posibles: FichaPublicaIndice[];  // lugares de datos públicos cuyo tipo suele vender lo buscado (sin confirmar)
  precios: PrecioOficialIndice[];  // precios oficiales de referencia de lo buscado
}

/** Responde una consulta con productos (y dónde conseguirlos) y establecimientos por nombre. */
export function responder(indice: Indice, texto: string, filtros: { sector?: string; mayor?: boolean } = {}): Resultado {
  const c = interpretar(texto, indice.sectores);
  if (filtros.mayor) c.mayor = true;
  if (filtros.sector) c.sector = filtros.sector;
  const filtrar = (o: OfertaIndice) =>
    (!c.mayor || o.venta !== 'detal') &&
    (!c.detal || o.venta !== 'mayor') &&
    (!c.sector || o.sector === c.sector) &&
    (!c.mercado || o.lugarTipo === 'mercado');

  const palabras = c.palabras;
  let productos: ResultadoProducto[];
  if (palabras.length === 0 && (c.mayor || c.mercado || c.sector)) {
    // «¿Dónde venden al por mayor?» o «¿qué hay en el mercado?»: todo lo que cumpla la intención.
    productos = indice.productos.map(p => ({ producto: p, puntaje: 1, ofertas: p.ofertas.filter(filtrar), filtradas: 0 })).filter(r => r.ofertas.length);
  } else {
    productos = indice.productos
      .map(p => ({ producto: p, puntaje: puntuarProducto(p, palabras) }))
      .filter(r => r.puntaje > 0)
      .map(r => {
        const ofertas = r.producto.ofertas.filter(filtrar);
        // Con intención de compra al por mayor, los productos marcados como mayoristas suben.
        const bonus = (c.mayor && r.producto.etiquetas.includes('mayorista') ? 0.5 : 0) + (ofertas.length ? 0.25 : 0) +
          (c.unidad && ofertas.some(o => o.unidad === c.unidad) ? 0.2 : 0);
        return { ...r, puntaje: r.puntaje + bonus, ofertas, filtradas: r.producto.ofertas.length - ofertas.length };
      });
  }
  productos.sort((a, b) => b.puntaje - a.puntaje || b.ofertas.length - a.ofertas.length || a.producto.nombre.localeCompare(b.producto.nombre, 'es'));
  for (const r of productos) r.ofertas = ordenarOfertas(r.ofertas, c);
  // Si la mejor coincidencia es exacta, no mezclar coincidencias muy débiles.
  const mejor = productos[0]?.puntaje ?? 0;
  productos = productos.filter(r => r.puntaje >= mejor * 0.55).slice(0, 8);

  const establecimientos = palabras.length
    ? indice.establecimientos.filter(e => {
        const ws = normalizar(e.nombre).split(' ').map(raiz);
        // Para nombres de negocios se pide una coincidencia fuerte: «maíz» no debe traer «Más» ni «Max».
        return palabras.every(q => ws.some(w => (coincide(q, w)?.peso ?? 0) >= 0.8));
      }).filter(e => !c.sector || e.sector === c.sector).slice(0, 6)
    : [];

  // Lugares de datos públicos: solo por el tipo de tienda, nunca como si se supiera que lo tienen.
  const orden = new Map(productos.map((r, i) => [r.producto.id, i]));
  const rango = (f: FichaPublicaIndice) => Math.min(...f.productos.map(id => orden.get(id) ?? Infinity));
  const posibles = palabras.length || c.sector
    ? (indice.publicos ?? []).filter(f => rango(f) !== Infinity && (!c.sector || f.sector === c.sector))
        .sort((a, b) => rango(a) - rango(b) || b.actualizado.localeCompare(a.actualizado) || a.nombre.localeCompare(b.nombre, 'es'))
        .slice(0, 8)
    : [];
  const precios = (indice.precios ?? []).filter(p => orden.has(p.producto)).sort((a, b) => orden.get(a.producto)! - orden.get(b.producto)!);

  let sugerencias: string[] = [];
  if (!productos.length && !establecimientos.length && palabras.length) {
    const vocab = new Set(indice.productos.flatMap(p => normalizar(p.nombre).split(' ').concat(p.terminos.flatMap(t => t.split(' ')))).filter(w => w.length > 3));
    sugerencias = palabras.flatMap(q => [...vocab].filter(w => distancia(q, w, 3) <= 3).sort((a, b) => distancia(q, a, 3) - distancia(q, b, 3)).slice(0, 2)).slice(0, 3);
  }
  return { consulta: c, productos, establecimientos, sugerencias, posibles, precios };
}
