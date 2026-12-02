/**
 * CP-REG-001 · Simuladores del observatorio regional. Calculan en el navegador con las funciones de src/lib/regiones.ts;
 * no guardan ni envían lo que escribe el usuario.
 */
import { basketShare, project } from '../lib/regiones';

interface SimData { basket: number; basketCapital: number; medianHousehold: number; gdp: number; low: number; high: number; pop: number }
const money = (n: number, d = 0) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

function basketSim(el: HTMLElement, data: SimData) {
  const inc = el.querySelector<HTMLInputElement>('#rb-inc')!, ref = el.querySelector<HTMLSelectElement>('#rb-ref')!;
  const out = el.querySelector<HTMLElement>('[data-out="share"]')!, note = el.querySelector<HTMLElement>('[data-out="note"]')!;
  const run = () => {
    const income = Number(inc.value), basket = ref.value === 'capital' ? data.basketCapital : data.basket;
    const s = basketShare(basket, income);
    if (!(income > 0) || !Number.isFinite(s)) { out.textContent = '—'; note.textContent = 'Escribe un ingreso mayor que cero.'; return; }
    out.textContent = `${Math.round(s * 100)} %`;
    const left = income - basket;
    note.textContent = left >= 0
      ? `La canasta de alimentos cuesta B/. ${money(basket, 2)} al mes. Te quedarían B/. ${money(left, 2)} para vivienda, transporte, electricidad y todo lo demás.`
      : `La canasta de alimentos (B/. ${money(basket, 2)}) supera tu ingreso en B/. ${money(-left, 2)} al mes.`;
  };
  inc.addEventListener('input', run); ref.addEventListener('change', run); run();
}

function scenarioSim(el: HTMLElement, data: SimData) {
  const g = el.querySelector<HTMLInputElement>('#rs-g')!, p = el.querySelector<HTMLInputElement>('#rs-p')!;
  const go = el.querySelector<HTMLOutputElement>('#rs-go')!, po = el.querySelector<HTMLOutputElement>('#rs-po')!;
  const out = el.querySelector<HTMLElement>('[data-out="gdp"]')!, note = el.querySelector<HTMLElement>('[data-out="note"]')!;
  const run = () => {
    const rg = Number(g.value) / 100, rp = Number(p.value) / 100;
    go.textContent = `${Number(g.value).toFixed(1)} %`; po.textContent = `${Number(p.value).toFixed(1)} %`;
    const g30 = project(data.gdp, rg, 2024, 2030), g35 = project(data.gdp, rg, 2024, 2035), p35 = project(data.pop, rp, 2024, 2035);
    const lo = project(data.low, rg, 2024, 2035), hi = project(data.high, rg, 2024, 2035);
    out.textContent = `B/. ${money(g35)} M en 2035`;
    note.textContent = `Balboas de 2024, sin inflación. En 2030: B/. ${money(g30)} millones. En 2035, con el rango de métodos de 2024: entre ${money(lo)} y ${money(hi)} millones, para unos ${money(p35)} habitantes: B/. ${money(g35 * 1e6 / p35)} por habitante (hoy, ${money(data.gdp * 1e6 / data.pop)}).`;
  };
  g.addEventListener('input', run); p.addEventListener('input', run); run();
}

if (typeof document !== 'undefined') {
  document.querySelectorAll<HTMLElement>('[data-region-sim]').forEach(el => {
    const data = JSON.parse(el.dataset.sim ?? '{}') as SimData;
    if (el.dataset.regionSim === 'basket') basketSim(el, data);
    else if (el.dataset.regionSim === 'scenario') scenarioSim(el, data);
  });
}
