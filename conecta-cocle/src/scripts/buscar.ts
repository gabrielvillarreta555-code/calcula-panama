// Buscador en el navegador. Las tarjetas ya vienen en el HTML (funciona sin JavaScript);
// este script solo las filtra, ordena y actualiza la dirección para poder compartir la búsqueda.
import { buscar, type EntradaIndice } from '../lib/busqueda.ts';

const form = document.querySelector<HTMLFormElement>('[data-buscador]');
const datos = document.getElementById('indice-negocios');
const lista = document.querySelector<HTMLUListElement>('[data-resultados]');
const resumen = document.querySelector<HTMLElement>('[data-resumen]');
const vacio = document.querySelector<HTMLElement>('[data-vacio]');

if (form && datos && lista && resumen && vacio) {
  const indice: EntradaIndice[] = JSON.parse(datos.textContent || '[]');
  const tarjetas = new Map<string, HTMLElement>();
  lista.querySelectorAll<HTMLElement>('[data-negocio]').forEach(li => tarjetas.set(li.dataset.negocio!, li));
  const q = form.elements.namedItem('q') as HTMLInputElement;
  const cat = form.elements.namedItem('categoria') as HTMLSelectElement;
  const sec = form.elements.namedItem('sector') as HTMLSelectElement;

  const params = new URLSearchParams(location.search);
  q.value = params.get('q') ?? '';
  if ([...cat.options].some(o => o.value === params.get('categoria'))) cat.value = params.get('categoria')!;
  if ([...sec.options].some(o => o.value === params.get('sector'))) sec.value = params.get('sector')!;

  const aplicar = (actualizarUrl: boolean) => {
    const resultado = buscar(indice, { q: q.value, categoria: cat.value, sector: sec.value });
    tarjetas.forEach(li => { li.hidden = true; });
    resultado.forEach(e => { const li = tarjetas.get(e.slug); if (li) { li.hidden = false; lista.appendChild(li); } });
    const total = resultado.length;
    const hayFiltro = Boolean(q.value.trim() || cat.value || sec.value);
    resumen.textContent = hayFiltro
      ? `${total} ${total === 1 ? 'negocio encontrado' : 'negocios encontrados'}`
      : `${total} ${total === 1 ? 'negocio' : 'negocios'} en Conecta Coclé`;
    vacio.hidden = total > 0 || indice.length === 0;
    if (actualizarUrl) {
      const p = new URLSearchParams();
      if (q.value.trim()) p.set('q', q.value.trim());
      if (cat.value) p.set('categoria', cat.value);
      if (sec.value) p.set('sector', sec.value);
      const qs = p.toString();
      history.replaceState(null, '', qs ? `?${qs}` : location.pathname);
    }
  };

  let espera: number | undefined;
  q.addEventListener('input', () => { clearTimeout(espera); espera = window.setTimeout(() => aplicar(true), 120); });
  cat.addEventListener('change', () => aplicar(true));
  sec.addEventListener('change', () => aplicar(true));
  form.addEventListener('submit', ev => { ev.preventDefault(); aplicar(true); lista.focus(); });
  aplicar(false);
}
