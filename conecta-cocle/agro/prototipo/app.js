// Conecta Agro: interfaz del prototipo. Usa las funciones de lib/agro.mjs, que el armado copia antes de este archivo,
// y los datos ficticios en DATOS. No hace ninguna petición a internet ni abre WhatsApp.
(() => {
  const $ = s => document.querySelector(s);
  const el = (tag, attrs = {}, ...hijos) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
    }
    for (const h of hijos.flat()) if (h != null && h !== false) n.append(h.nodeType ? h : document.createTextNode(String(h)));
    return n;
  };
  const ICONOS = { granos: '🌽', raices: '🥔', frutas: '🍊', hortalizas: '🥬', aves: '🥚', leche: '🥛', ganado: '🐄', insumos: '🌱', servicios: '🚚' };
  const VERIF = { visita: 'Visitado en persona', whatsapp: 'Confirmado por WhatsApp', 'sin-verificar': 'Sin verificar todavía' };
  const productores = new Map(DATOS.productores.map(p => [p.id, p]));
  const estadoApp = { tab: 'ofertas', q: '', distrito: '', grupo: '', desplazamiento: 0 };
  const hoy = () => sumarDias(DATOS.hoy, estadoApp.desplazamiento);
  const dinero = n => `B/. ${Number(n).toFixed(2)}`;

  function tarjeta(pub, tipo) {
    const p = producto(pub.producto);
    const quien = tipo === 'oferta' ? productores.get(pub.productor) : null;
    const est = estado(pub, hoy());
    return el('article', { class: 'tarjeta' },
      el('div', { class: 'tarjeta-cabeza' },
        el('span', { class: 'icono', 'aria-hidden': 'true' }, ICONOS[p.grupo]),
        el('div', {},
          el('h3', {}, tipo === 'oferta' ? p.nombre : `Se busca: ${p.nombre.toLowerCase()}`),
          el('p', { class: 'detalle' }, pub.detalle ?? (pub.nombre ? `${TIPOS_COMPRADOR[pub.comprador]} · ${pub.nombre}` : ''))
        )
      ),
      el('dl', { class: 'datos' },
        el('div', {}, el('dt', {}, 'Cantidad'), el('dd', {}, cantidadTexto(pub.cantidad, pub.unidad), pub.frecuencia && pub.frecuencia !== 'una_vez' ? ` (${pub.frecuencia})` : '')),
        el('div', {}, el('dt', {}, 'Precio'), el('dd', {}, pub.precio ? `${dinero(pub.precio)} por ${UNIDADES[pub.unidad]}` : 'A conversar')),
        el('div', {}, el('dt', {}, 'Dónde'), el('dd', {}, `${pub.corregimiento}, ${pub.distrito}`)),
        el('div', {}, el('dt', {}, 'Entrega'), el('dd', {}, pub.entrega.map(e => ENTREGAS[e]).join(' · ')))
      ),
      quien ? el('p', { class: 'quien' }, `${quien.nombre} · `, el('span', { class: `sello sello-${quien.verificado}` }, VERIF[quien.verificado])) : null,
      el('p', { class: 'vence' }, est === 'proxima' ? `Disponible desde el ${pub.desde} · ${textoCaducidad(pub, hoy())}` : textoCaducidad(pub, hoy())),
      el('button', { class: 'boton boton-whatsapp', type: 'button', onclick: () => abrirMensaje(pub, tipo) }, 'Escribir por WhatsApp')
    );
  }

  function abrirMensaje(pub, tipo) {
    const quien = tipo === 'oferta' ? productores.get(pub.productor) : pub;
    $('#mensaje-texto').textContent = mensajeContacto(pub, tipo);
    $('#mensaje-numero').textContent = `Número de prueba: +${quien.contacto.whatsapp} (no existe). En la versión real, este botón abriría WhatsApp con el mensaje listo.`;
    $('#dialogo-mensaje').showModal();
  }

  function filtrarGrupo(lista) {
    return estadoApp.grupo ? lista.filter(x => producto(x.producto ?? x.productos?.[0])?.grupo === estadoApp.grupo || x.productos?.some(id => producto(id).grupo === estadoApp.grupo)) : lista;
  }

  function pintar() {
    const r = buscar(DATOS, estadoApp.q, { hoy: hoy(), distrito: estadoApp.distrito, tipo: 'todo' });
    const ofertas = filtrarGrupo(r.ofertas), solicitudes = filtrarGrupo(r.solicitudes), dir = filtrarGrupo(r.productores);
    $('#cuenta-ofertas').textContent = ofertas.length;
    $('#cuenta-solicitudes').textContent = solicitudes.length;
    $('#cuenta-productores').textContent = dir.length;
    for (const b of document.querySelectorAll('[role=tab]')) b.setAttribute('aria-selected', String(b.dataset.tab === estadoApp.tab));
    const lista = $('#lista');
    lista.replaceChildren();
    const i = r.interpretacion;
    const entendi = [];
    if (i.productos.length) entendi.push(i.productos.map(id => producto(id).nombre.toLowerCase()).join(', '));
    if (i.distrito) entendi.push(`en ${i.distrito}`);
    $('#entendi').textContent = estadoApp.q ? (entendi.length ? `Busco: ${entendi.join(' ')}` : 'No reconocí el producto; muestro lo que se parece.') : '';
    if (estadoApp.tab === 'ofertas') ofertas.forEach(o => lista.append(tarjeta(o, 'oferta')));
    if (estadoApp.tab === 'solicitudes') solicitudes.forEach(s => lista.append(tarjeta(s, 'solicitud')));
    if (estadoApp.tab === 'productores') dir.forEach(p => lista.append(el('article', { class: 'tarjeta' },
      el('div', { class: 'tarjeta-cabeza' }, el('span', { class: 'icono', 'aria-hidden': 'true' }, ICONOS[producto(p.productos[0]).grupo]),
        el('div', {}, el('h3', {}, p.nombre), el('p', { class: 'detalle' }, `${{ productor: 'Productor', asociacion: 'Asociación o grupo', transportista: 'Transportista', proveedor: 'Proveedor de insumos' }[p.tipo]} · ${p.corregimiento}, ${p.distrito}`))),
      el('p', {}, 'Ofrece: ', p.productos.map(id => producto(id).nombre).join(', ')),
      el('p', { class: 'quien' }, el('span', { class: `sello sello-${p.verificado}` }, VERIF[p.verificado]), ` · Registro: ${{ asistido: 'con ayuda en persona', whatsapp: 'por WhatsApp', feria: 'en una feria' }[p.registro]}`)
    )));
    if (!lista.children.length) lista.append(el('div', { class: 'vacio' },
      el('p', {}, estadoApp.tab === 'ofertas' ? 'Nadie ha publicado eso todavía.' : estadoApp.tab === 'solicitudes' ? 'Nadie está buscando eso todavía.' : 'No hay productores con eso en el directorio.'),
      el('button', { class: 'boton', type: 'button', onclick: () => mostrar('registro') }, estadoApp.tab === 'ofertas' ? 'Publicar que lo busco' : 'Publicar que lo tengo')));
    const c = coincidencias(DATOS.ofertas, DATOS.solicitudes, hoy());
    $('#coincidencias').replaceChildren(...c.map(x => el('li', {}, `${x.oferta} (${producto(DATOS.ofertas.find(o => o.id === x.oferta).producto).nombre}) → ${x.solicitudes.join(', ')}`)));
    $('#hoy-simulado').textContent = hoy();
  }

  function mostrar(vista) {
    for (const v of document.querySelectorAll('[data-vista]')) v.hidden = v.dataset.vista !== vista;
    window.scrollTo(0, 0);
    if (vista === 'registro') $('#reg-producto').focus();
  }

  // Portada: botones grandes
  $('#ir-comprar').addEventListener('click', () => { estadoApp.tab = 'ofertas'; mostrar('buscar'); pintar(); $('#q').focus(); });
  $('#ir-vender').addEventListener('click', () => { estadoApp.tab = 'solicitudes'; mostrar('buscar'); pintar(); });
  $('#ir-transporte').addEventListener('click', () => { estadoApp.q = 'transporte'; $('#q').value = 'transporte'; estadoApp.tab = 'ofertas'; mostrar('buscar'); pintar(); });
  $('#ir-registro').addEventListener('click', () => mostrar('registro'));
  for (const b of document.querySelectorAll('[data-volver]')) b.addEventListener('click', () => mostrar('portada'));

  // Búsqueda
  $('#form-buscar').addEventListener('submit', e => { e.preventDefault(); estadoApp.q = $('#q').value; const i = interpretar(estadoApp.q); if (i.intencion === 'vender') estadoApp.tab = 'solicitudes'; else if (i.intencion === 'comprar') estadoApp.tab = 'ofertas'; pintar(); });
  $('#q').addEventListener('input', () => { estadoApp.q = $('#q').value; pintar(); });
  $('#distrito').addEventListener('change', e => { estadoApp.distrito = e.target.value; pintar(); });
  for (const b of document.querySelectorAll('[role=tab]')) b.addEventListener('click', () => { estadoApp.tab = b.dataset.tab; pintar(); });
  const chips = $('#grupos');
  chips.append(el('button', { type: 'button', class: 'chip', 'aria-pressed': 'true', 'data-grupo': '' }, 'Todo'));
  for (const [id, nombre] of Object.entries(GRUPOS)) chips.append(el('button', { type: 'button', class: 'chip', 'aria-pressed': 'false', 'data-grupo': id }, `${ICONOS[id]} ${nombre}`));
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    estadoApp.grupo = b.dataset.grupo;
    for (const c of chips.children) c.setAttribute('aria-pressed', String(c === b));
    pintar();
  });

  // Simulador de días (para probar la caducidad)
  $('#dias').addEventListener('input', e => { estadoApp.desplazamiento = Number(e.target.value); $('#dias-valor').textContent = e.target.value; pintar(); });

  // Registro asistido
  const regProducto = $('#reg-producto');
  for (const [g, nombre] of Object.entries(GRUPOS)) {
    const og = el('optgroup', { label: nombre });
    CATALOGO.filter(p => p.grupo === g).forEach(p => og.append(el('option', { value: p.id }, p.nombre)));
    regProducto.append(og);
  }
  const regUnidad = $('#reg-unidad');
  const ponerUnidades = () => { regUnidad.replaceChildren(...producto(regProducto.value).unidades.map(u => el('option', { value: u }, UNIDADES[u]))); };
  regProducto.addEventListener('change', ponerUnidades);
  ponerUnidades();
  for (const d of DISTRITOS) { $('#reg-distrito').append(el('option', { value: d }, d)); $('#distrito').append(el('option', { value: d }, d)); }
  $('#form-registro').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const r = mensajeRegistro({
      rol: f.get('rol'), producto: f.get('producto'), cantidad: f.get('cantidad'), unidad: f.get('unidad'),
      distrito: f.get('distrito'), corregimiento: f.get('corregimiento')?.trim(), entrega: f.getAll('entrega'),
      precio: f.get('precio'), nombre: f.get('nombre')?.trim()
    });
    $('#reg-errores').replaceChildren(...r.errores.map(x => el('li', {}, x)));
    $('#reg-resultado').hidden = !r.texto;
    $('#reg-texto').textContent = r.texto;
    if (r.texto) $('#reg-resultado').scrollIntoView({ block: 'start' });
  });
  $('#reg-copiar').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#reg-texto').textContent); $('#reg-copiado').textContent = 'Copiado. En la versión real se enviaría por WhatsApp al equipo de Conecta.'; }
    catch { $('#reg-copiado').textContent = 'No se pudo copiar; selecciona el texto y cópialo.'; }
  });
  $('#cerrar-mensaje').addEventListener('click', () => $('#dialogo-mensaje').close());

  mostrar('portada');
  pintar();
})();
