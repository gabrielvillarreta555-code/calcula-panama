// La página es estática: una ficha puede envejecer después de compilada.
// Este script recalcula el aviso de «más de 6 meses sin actualizar» con la fecha de hoy del visitante.
import { estaDesactualizada, hoyPanama } from '../lib/fechas.ts';

const hoy = hoyPanama();
document.querySelectorAll<HTMLElement>('[data-actualizado]').forEach(el => {
  const vieja = estaDesactualizada(el.dataset.actualizado!, hoy);
  el.querySelectorAll<HTMLElement>('[data-vieja]').forEach(a => { a.hidden = !vieja; });
});
