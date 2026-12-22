// Buscador en el navegador. Dos partes:
// 1. «Dónde conseguirlo» (0.3): responde la necesidad con el motor por productos y servicios.
// 2. Negocios registrados (0.1): las tarjetas ya vienen en el HTML (funciona sin JavaScript); aquí solo se filtran.
// La búsqueda se refleja en la dirección para poder compartirla.
import { buscar, type EntradaIndice } from '../lib/busqueda.ts';
import type { Indice } from '../lib/motor.ts';
import { montar } from './necesidades.ts';

const form = document.querySelector<HTMLFormElement>('[data-buscador]');
const datos = document.getElementById('indice-negocios');
const datosComercio = document.getElementById('indice-comercial');
const lista = document.querySelector<HTMLUListElement>('[data-resultados]');
const resumen = document.querySelector<HTMLElement>('[data-resumen]');
const vacio = document.querySelector<HTMLElement>('[data-vacio]');
const zona = document.querySelector<HTMLElement>('[data-necesidades]');

if (form && zona && datosComercio) {
  const q = form.elements.namedItem('q') as HTMLInputElement;
  const cat = form.elements.namedItem('categoria') as HTMLSelectElement;
  const sec = form.elements.namedItem('sector') as HTMLSelectElement;
  const mayor = form.elements.namedItem('mayor') as HTMLInputElement;

  const indiceComercial: Indice = JSON.parse(datosComercio.textContent || '{"productos":[],"establecimientos":[],"sectores":[],"publicos":[],"precios":[]}');
  const mostrarNecesidad = montar(zona, indiceComercial, {
    base: zona.dataset.base ?? '/',
    formAporte: zona.dataset.formAporte ?? '',
    formNoEncuentro: zona.dataset.formNoEncuentro ?? ''
  });

  const indice: EntradaIndice[] = datos ? JSON.parse(datos.textContent || '[]') : [];
  const tarjetas = new Map<string, HTMLElement>();
  lista?.querySelectorAll<HTMLElement>('[data-negocio]').forEach(li => tarjetas.set(li.dataset.negocio!, li));

  const params = new URLSearchParams(location.search);
  q.value = params.get('q') ?? '';
  if ([...cat.options].some(o => o.value === params.get('categoria'))) cat.value = params.get('categoria')!;
  if ([...sec.options].some(o => o.value === params.get('sector'))) sec.value = params.get('sector')!;
  mayor.checked = params.get('mayor') === '1';

  const aplicar = (actualizarUrl: boolean) => {
    mostrarNecesidad(q.value, { ...(sec.value ? { sector: sec.value } : {}), mayor: mayor.checked });

    if (lista && resumen && vacio) {
      const resultado = buscar(indice, { q: q.value, categoria: cat.value, sector: sec.value });
      tarjetas.forEach(li => { li.hidden = true; });
      resultado.forEach(e => { const li = tarjetas.get(e.slug); if (li) { li.hidden = false; lista.appendChild(li); } });
      const total = resultado.length;
      const hayFiltro = Boolean(q.value.trim() || cat.value || sec.value);
      resumen.textContent = hayFiltro
        ? `${total} ${total === 1 ? 'negocio registrado encontrado' : 'negocios registrados encontrados'}`
        : `${total} ${total === 1 ? 'negocio registrado' : 'negocios registrados'} en Conecta Coclé`;
      vacio.hidden = total > 0 || indice.length === 0;
    }

    if (actualizarUrl) {
      const p = new URLSearchParams();
      if (q.value.trim()) p.set('q', q.value.trim());
      if (cat.value) p.set('categoria', cat.value);
      if (sec.value) p.set('sector', sec.value);
      if (mayor.checked) p.set('mayor', '1');
      const qs = p.toString();
      history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
    }
  };

  zona.addEventListener('click', ev => {
    const s = (ev.target as HTMLElement).closest<HTMLElement>('[data-sugerencia]');
    if (s) { q.value = s.dataset.sugerencia!; aplicar(true); q.focus(); }
  });

  let espera: number | undefined;
  q.addEventListener('input', () => { clearTimeout(espera); espera = window.setTimeout(() => aplicar(true), 150); });
  cat.addEventListener('change', () => aplicar(true));
  sec.addEventListener('change', () => aplicar(true));
  mayor.addEventListener('change', () => aplicar(true));
  form.addEventListener('submit', ev => { ev.preventDefault(); aplicar(true); (zona.hidden ? lista : zona)?.focus(); });
  aplicar(false);

  // Los lugares de datos públicos (OpenStreetMap) llegan después, para no hacer pesada la portada.
  if (zona.dataset.indicePublico) {
    fetch(zona.dataset.indicePublico)
      .then(r => (r.ok ? r.json() : null))
      .then((extra: Pick<Indice, 'publicos' | 'establecimientos'> | null) => {
        if (!extra) return;
        indiceComercial.publicos.push(...extra.publicos);
        indiceComercial.establecimientos.push(...extra.establecimientos);
        if (q.value.trim() || sec.value || mayor.checked) mostrarNecesidad(q.value, { ...(sec.value ? { sector: sec.value } : {}), mayor: mayor.checked });
      })
      .catch(() => { /* sin conexión: el buscador sigue con lo comprobado */ });
  }
}
