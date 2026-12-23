import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BOTONES, coincide, botonDe } from '../lib/mapa.mjs';

interface Punto { slug: string; nombre: string; clase: string; categoria: string; productos: string[]; lat: number; lng: number; ruta: string; publico: boolean }

const pagina = document.querySelector<HTMLElement>('[data-mapa-pagina]');
if (pagina) {
  const base = pagina.dataset.base ?? '/';
  const estado = pagina.querySelector<HTMLElement>('[data-mapa-estado]')!;
  const lista = pagina.querySelector<HTMLUListElement>('[data-lista]')!;
  const tituloLista = pagina.querySelector<HTMLElement>('[data-lista-titulo]')!;
  const botones = [...pagina.querySelectorAll<HTMLButtonElement>('[data-boton]')];
  const CENTRO: L.LatLngTuple = [8.5195, -80.3575];

  const mapa = L.map('mapa', { zoomControl: true, scrollWheelZoom: false, tap: true } as L.MapOptions).setView(CENTRO, 14);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© <a href="https://www.openstreetmap.org/copyright">colaboradores de OpenStreetMap</a>'
  }).addTo(mapa);
  const capa = L.layerGroup().addTo(mapa);

  let puntos: Punto[] = [];
  const elegido = () => botones.find(b => b.getAttribute('aria-pressed') === 'true')?.dataset.boton ?? 'todo';

  function ficha(p: Punto) {
    const div = document.createElement('div');
    div.className = 'popup-mapa';
    const n = document.createElement('strong'); n.textContent = p.nombre;
    const c = document.createElement('span'); c.textContent = p.clase;
    const s = document.createElement('em'); s.textContent = p.publico ? 'Dato público sin verificar' : 'Negocio registrado';
    const a = document.createElement('a'); a.href = base + p.ruta; a.textContent = 'Ver ficha';
    const ir = document.createElement('a');
    ir.href = `https://www.google.com/maps/search/?api=1&query=${p.lat}%2C${p.lng}`; ir.target = '_blank'; ir.rel = 'noopener'; ir.textContent = 'Cómo llegar';
    const acc = document.createElement('span'); acc.className = 'acciones-popup'; acc.append(a, ir);
    div.append(n, c, s, acc);
    return div;
  }

  // Encuadre: si la mayoría está en el mismo pueblo, se acerca ahí y no a un lugar suelto lejano.
  function cercanos(vis: Punto[]) {
    const med = (a: number[]) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)]!;
    const c = L.latLng(med(vis.map(p => p.lat)), med(vis.map(p => p.lng)));
    const cerca = vis.filter(p => c.distanceTo([p.lat, p.lng]) < 6000);
    return cerca.length >= vis.length * 0.7 ? cerca : vis;
  }

  function pintar(id: string, ajustar = true) {
    const b = BOTONES.find(x => x.id === id);
    const vis = puntos.filter(p => coincide(p, b));
    capa.clearLayers();
    for (const p of vis) {
      const color = (b ?? botonDe(p))?.color ?? '#14532d';
      L.circleMarker([p.lat, p.lng], { radius: 8, color: '#fff', weight: 2, fillColor: color, fillOpacity: 0.95 })
        .bindPopup(() => ficha(p)).addTo(capa);
    }
    if (ajustar && vis.length) mapa.fitBounds(L.latLngBounds(cercanos(vis).map(p => [p.lat, p.lng] as L.LatLngTuple)), { padding: [30, 30], maxZoom: 16 });
    tituloLista.textContent = `${b ? b.nombre : 'Todos los lugares'} (${vis.length})`;
    lista.replaceChildren(...vis.slice().sort((x, y) => x.nombre.localeCompare(y.nombre, 'es')).map(p => {
      const li = document.createElement('li');
      const a = document.createElement('a'); a.href = base + p.ruta; a.textContent = p.nombre;
      const c = document.createElement('span'); c.className = 'nota'; c.textContent = ` · ${p.clase}`;
      li.append(a, c);
      return li;
    }));
  }

  function elegir(id: string, ajustar = true) {
    botones.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.boton === id)));
    const u = new URL(location.href);
    if (id === 'todo') u.searchParams.delete('ver'); else u.searchParams.set('ver', id);
    history.replaceState(null, '', u);
    pintar(id, ajustar);
  }

  botones.forEach(b => b.addEventListener('click', () => elegir(b.dataset.boton!)));

  fetch(pagina.dataset.puntos!)
    .then(r => r.json())
    .then((d: Punto[]) => {
      puntos = d;
      estado.hidden = true;
      const pedido = new URLSearchParams(location.search).get('ver') ?? 'todo';
      const valido = botones.some(b => b.dataset.boton === pedido) ? pedido : 'todo';
      elegir(valido, valido !== 'todo');
      botones.find(b => b.dataset.boton === valido)?.scrollIntoView({ block: 'nearest', inline: 'center' });
    })
    .catch(() => { estado.textContent = 'No se pudieron cargar los lugares. Prueba de nuevo en un momento.'; });
}
