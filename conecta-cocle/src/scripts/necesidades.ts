// Buscador por necesidades (BLS-CC-003, secciones 2 y 8): muestra primero dónde conseguir lo que se busca,
// cómo llegar, precio conocido, venta al mayor o al detal, horario, disponibilidad y fecha de comprobación.
// Si no hay información comprobada, lo dice y ofrece aportar o pedir una investigación. Nunca inventa.
import { responder, type Indice, type OfertaIndice, type ResultadoProducto, type Resultado, type FichaPublicaIndice, type PrecioOficialIndice } from '../lib/motor.ts';
import { estaDesactualizada, fechaLarga, hoyPanama } from '../lib/fechas.ts';

const ETIQUETA: Record<string, string> = {
  'comprobado-presencial': 'Comprobado en persona',
  'confirmado-propietario': 'Confirmado por el propietario',
  'publicado-establecimiento': 'Publicado por el establecimiento',
  'comunidad-revisado': 'Aporte de la comunidad, revisado',
  'pendiente': 'Pendiente de comprobación',
  'desactualizado': 'Posiblemente desactualizado'
};
const VENTA: Record<string, string> = { detal: 'Al detal', mayor: 'Al por mayor', ambos: 'Al detal y al por mayor' };
const DISPONIBLE: Record<string, string> = {
  confirmada: 'Existencia confirmada', habitual: 'Lo venden habitualmente', agotada: 'Agotado en la última visita', desconocida: 'Sin confirmar'
};

type Hijo = Node | string | null | undefined | false;
function h(tag: string, attrs: Record<string, string> = {}, ...hijos: Hijo[]): HTMLElement {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  for (const c of hijos) if (c) el.append(c);
  return el;
}

const precio = (o: OfertaIndice) => o.precio === undefined ? null
  : `$${o.precio.toFixed(2)}${o.unidad === 'servicio' ? '' : ` por ${o.unidad}`}${o.precioNota ? ` (${o.precioNota})` : ''}`;

export function montar(raiz: HTMLElement, indice: Indice, opciones: { base: string; formAporte: string; formNoEncuentro: string }) {
  const hoy = hoyPanama();
  // El sitio es estático: lo que estaba vigente al compilar puede haber envejecido.
  for (const p of indice.productos) for (const o of p.ofertas) {
    if (o.evidencia !== 'pendiente' && estaDesactualizada(o.comprobado, hoy)) o.evidencia = 'desactualizado';
  }

  const enlaceForm = (plantilla: string, pagina: string, q: string) =>
    plantilla ? plantilla.replaceAll('{q}', encodeURIComponent(q)) : `${opciones.base}${pagina}/?q=${encodeURIComponent(q)}`;
  const externo = (plantilla: string): Record<string, string> => (plantilla ? { rel: 'noopener', target: '_blank' } : {});

  function acciones(q: string, texto: string) {
    return h('div', { class: 'acciones-ayuda' },
      h('p', {}, texto),
      h('a', { class: 'boton secundario', href: enlaceForm(opciones.formAporte, 'aportar', q), ...externo(opciones.formAporte) }, '¿Sabes dónde conseguirlo?'),
      h('a', { class: 'boton secundario', href: enlaceForm(opciones.formNoEncuentro, 'no-encuentro', q), ...externo(opciones.formNoEncuentro) }, 'No encuentro lo que busco'));
  }

  function tarjetaOferta(o: OfertaIndice) {
    const datos = h('dl', { class: 'datos' });
    const fila = (t: string, v: string | null | undefined) => { if (v) datos.append(h('dt', {}, t), h('dd', {}, v)); };
    fila('Precio conocido', precio(o) ?? 'Sin precio comprobado');
    fila('Venta', VENTA[o.venta]);
    fila('Compra mínima', o.minimo);
    fila('Horario', o.horario);
    fila('Disponibilidad', DISPONIBLE[o.disponibilidad]);
    return h('li', { class: 'oferta', 'data-oferta': o.id, 'data-evidencia': o.evidencia },
      h('h4', {}, h('a', { href: `${opciones.base}negocios/${o.est}/` }, o.estNombre)),
      o.relacion === 'referencia' ? h('p', { class: 'relacion' }, 'No registrado en Conecta Coclé: referencia de nuestra investigación.') : null,
      h('p', { class: 'donde' }, h('strong', {}, 'Dónde: '), o.donde || o.sectorNombre),
      o.comoLlegar ? h('p', { class: 'llegar' }, h('strong', {}, 'Cómo llegar: '), o.comoLlegar) : null,
      datos,
      h('p', { class: `evidencia ev-${o.evidencia}` },
        h('span', { class: 'sello' }, ETIQUETA[o.evidencia] ?? o.evidencia),
        ` · comprobado el ${fechaLarga(o.comprobado)}`),
      o.fuentes.length ? h('details', { class: 'fuentes' }, h('summary', {}, `Fuentes (${o.fuentes.length})`), h('ul', {}, ...o.fuentes.map(f => h('li', {}, f)))) : null,
      o.mapa ? h('a', { class: 'enlace-mapa', href: o.mapa, rel: 'noopener', target: '_blank' }, 'Ver en Google Maps') : null);
  }

  function comparar(r: ResultadoProducto) {
    const tabla = h('table', {},
      h('caption', { class: 'visualmente-oculto' }, `Comparación de lugares para ${r.producto.nombre}`),
      h('thead', {}, h('tr', {}, ...['Lugar', 'Precio', 'Venta', 'Disponibilidad', 'Comprobado'].map(t => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, ...r.ofertas.map(o => h('tr', {},
        h('th', { scope: 'row' }, o.estNombre),
        h('td', {}, precio(o) ?? '—'),
        h('td', {}, VENTA[o.venta] ?? ''),
        h('td', {}, DISPONIBLE[o.disponibilidad] ?? ''),
        h('td', {}, `${fechaLarga(o.comprobado)} · ${ETIQUETA[o.evidencia]}`)))));
    return h('details', { class: 'comparar' }, h('summary', {}, `Comparar los ${r.ofertas.length} lugares`), h('div', { class: 'tabla-desliza' }, tabla));
  }

  function precioOficial(p: PrecioOficialIndice) {
    return h('p', { class: 'precio-oficial', 'data-precio-oficial': p.producto },
      h('strong', {}, 'Precio oficial de referencia: '), `${p.texto}. ${p.naturaleza}, ${p.ambito.toLowerCase()}, ${p.periodo}. `,
      'No es el precio de una tienda. Fuente: ', h('a', { href: p.url, rel: 'noopener', target: '_blank' }, p.organismo), '.');
  }

  function posibles(lista: FichaPublicaIndice[]) {
    return h('section', { class: 'posibles', 'data-posibles': '', 'aria-labelledby': 'titulo-posibles' },
      h('h3', { id: 'titulo-posibles' }, 'Lugares que podrían tenerlo'),
      h('p', { class: 'nota' }, 'Salen de OpenStreetMap por el tipo de tienda. ', h('strong', {}, 'No sabemos si lo tienen hoy:'), ' pregunta antes de ir.'),
      h('ul', {}, ...lista.map(f => {
        const viejo = estaDesactualizada(f.actualizado, hoy);
        return h('li', { 'data-publico': f.slug },
          h('a', { href: `${opciones.base}lugares/${f.slug}/` }, f.nombre),
          h('span', { class: 'clase' }, [f.clase, f.donde ?? f.sectorNombre].filter(Boolean).join(' · ')),
          h('span', { class: 'clase' }, `Dato público sin verificar · copiado el ${fechaLarga(f.actualizado)}${viejo ? ' · puede estar desactualizado' : ''}`),
          f.horario ? h('span', { class: 'clase' }, `Horario según el mapa: ${f.horario}`) : null);
      })),
      h('p', { class: 'nota credito-mapa' }, 'Datos de mapa © ', h('a', { href: 'https://www.openstreetmap.org/copyright', rel: 'noopener', target: '_blank' }, 'colaboradores de OpenStreetMap'), ' (ODbL).'));
  }

  function bloqueProducto(r: ResultadoProducto, res: Resultado) {
    const p = r.producto;
    const art = h('article', { class: 'necesidad', 'data-producto': p.id },
      h('h3', {}, p.nombre, ' ', h('small', {}, `${p.tipo === 'servicio' ? 'Servicio' : 'Producto'} · ${p.rubroNombre}`)));
    if (r.ofertas.length) {
      art.append(h('p', { class: 'cuantos' }, r.ofertas.length === 1 ? '1 lugar donde conseguirlo' : `${r.ofertas.length} lugares donde conseguirlo`));
      art.append(h('ol', { class: 'ofertas' }, ...r.ofertas.map(tarjetaOferta)));
      if (r.ofertas.length >= 2) art.append(comparar(r));
    } else {
      art.append(h('p', { class: 'sin-info' }, r.filtradas
        ? `Hay ${r.filtradas === 1 ? 'un lugar' : `${r.filtradas} lugares`} con ${p.nombre.toLowerCase()}, pero no ${r.filtradas === 1 ? 'cumple' : 'cumplen'} lo que pediste${res.consulta.mayor ? ' (venta al por mayor)' : ''}${res.consulta.sector ? ' en ese sector' : ''}.`
        : `Todavía no tenemos un lugar comprobado donde conseguir ${p.nombre.toLowerCase()}.`));
    }
    for (const po of res.precios.filter(x => x.producto === p.id)) art.append(precioOficial(po));
    if (r.filtradas && r.ofertas.length) art.append(h('p', { class: 'nota' }, `${r.filtradas === 1 ? 'Otro lugar no cumple' : `Otros ${r.filtradas} lugares no cumplen`} el filtro que pusiste.`));
    if (p.ruta) art.append(h('p', {}, h('a', { href: `${opciones.base}${p.ruta}` }, `Ver todo sobre ${p.nombre.toLowerCase()} en Penonomé`)));
    return art;
  }

  return function mostrar(q: string, filtros: { sector?: string; mayor?: boolean }) {
    raiz.replaceChildren();
    const hayIntencion = Boolean(q.trim() || filtros.mayor);
    raiz.hidden = !hayIntencion;
    if (!hayIntencion) return null;
    const res = responder(indice, q, filtros);
    const conOfertas = res.productos.filter(r => r.ofertas.length);
    raiz.append(h('h2', { id: 'titulo-necesidades' }, 'Dónde conseguirlo'));
    if (!res.productos.length && !res.establecimientos.length) {
      raiz.append(h('div', { class: 'vacio', 'data-sin-resultados': '' },
        h('p', {}, h('strong', {}, `No tenemos información comprobada sobre «${q.trim()}».`)),
        res.sugerencias.length ? h('p', {}, '¿Quisiste decir ', ...res.sugerencias.flatMap((s, i) => [i ? ', ' : '', h('button', { type: 'button', class: 'sugerencia', 'data-sugerencia': s }, s)]), '?') : null,
        acciones(q, 'Puedes contarnos dónde lo viste o pedirnos que lo investiguemos.')));
      return res;
    }
    for (const r of res.productos) raiz.append(bloqueProducto(r, res));
    if (res.posibles.length) raiz.append(posibles(res.posibles));
    if (res.establecimientos.length) {
      raiz.append(h('h3', {}, 'Establecimientos con ese nombre'),
        h('ul', { class: 'lista-simple' }, ...res.establecimientos.map(e => h('li', {}, h('a', { href: `${opciones.base}${e.ruta ?? `negocios/${e.slug}/`}` }, e.nombre), ` · ${e.categoria}${e.relacion === 'publico' ? ' · dato público sin verificar' : ''}`))));
    }
    raiz.append(acciones(q, conOfertas.length ? '¿Conoces otro lugar o un precio más reciente?'
      : res.posibles.length ? '¿Confirmaste que alguno lo tiene? Cuéntanos y lo revisamos. Si no, podemos investigarlo.'
      : 'Si sabes dónde conseguirlo, cuéntanos. Si no, podemos investigarlo.'));
    return res;
  };
}
