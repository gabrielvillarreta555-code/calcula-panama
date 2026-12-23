// La página es estática: una ficha o un dato puede envejecer después de compilado.
// Este script recalcula, con la fecha de hoy en Panamá, el aviso de «más de 6 meses sin actualizar»
// y el sello de evidencia de cada oferta («Posiblemente desactualizado»).
import { estaDesactualizada, hoyPanama } from '../lib/fechas.ts';

const hoy = hoyPanama();
document.querySelectorAll<HTMLElement>('[data-actualizado]').forEach(el => {
  const vieja = estaDesactualizada(el.dataset.actualizado!, hoy);
  el.querySelectorAll<HTMLElement>(':scope [data-vieja]').forEach(a => { a.hidden = !vieja; });
});
document.querySelectorAll<HTMLElement>('[data-oferta][data-comprobado]').forEach(el => {
  if (el.dataset.evidencia === 'pendiente' || !estaDesactualizada(el.dataset.comprobado!, hoy)) return;
  el.dataset.evidencia = 'desactualizado';
  const sello = el.querySelector<HTMLElement>('[data-sello]');
  if (sello) {
    sello.textContent = 'Posiblemente desactualizado';
    sello.parentElement?.setAttribute('class', 'evidencia ev-desactualizado');
  }
});
