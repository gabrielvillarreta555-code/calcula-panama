/**
 * Gráficos ligeros de la sección Economía (CP-ECON-002): HTML y SVG propios, sin librerías ni peticiones.
 * Cada `[data-chart]` lleva un JSON con su tipo (bars, stack, pair, line, cols) y sus datos.
 */
export interface ChartRow extends Array<string | number | undefined> {}
export interface ChartSpec {
  type: 'bars' | 'stack' | 'pair' | 'line' | 'cols';
  rows?: (string | number)[][]; series?: (string | { name: string; pts: [string, number | null][]; color?: string; dash?: boolean })[];
  unit?: string; dec?: number; max?: number; ymin?: number; ymax?: number; ticks?: number[]; tdec?: number;
  hot?: number[]; labels?: number[] | 'all'; aria?: string; h?: number;
}

export const fmt = (n: number, d = 1) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s: unknown) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const COL = ['var(--econ-a)', 'var(--econ-b)'];
const num = (v: unknown) => Number(v ?? 0);

function tipFor(box: HTMLElement) {
  let t = box.querySelector<HTMLElement>('.econ-tip');
  if (!t) { t = document.createElement('div'); t.className = 'econ-tip'; t.hidden = true; box.append(t); }
  return t;
}
function hover(box: HTMLElement, el: Element, text: string) {
  const t = tipFor(box);
  el.setAttribute('tabindex', '0');
  const show = () => { t.textContent = text; t.hidden = false; };
  el.addEventListener('pointerenter', show); el.addEventListener('focus', () => { show(); const r = (el as SVGGraphicsElement).getBoundingClientRect(), b = box.getBoundingClientRect(); t.style.left = Math.max(0, Math.min(r.left - b.left, b.width - 190)) + 'px'; t.style.top = (r.top - b.top - 40) + 'px'; });
  el.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); let x = (e as PointerEvent).clientX - r.left + 12; if (x > r.width - 190) x -= 210; t.style.left = Math.max(0, x) + 'px'; t.style.top = ((e as PointerEvent).clientY - r.top - 38) + 'px'; });
  el.addEventListener('pointerleave', () => { t.hidden = true; }); el.addEventListener('blur', () => { t.hidden = true; });
}
const legend = (names?: string[], colors: (string | undefined)[] = []) => names && names.length > 1 ? `<div class="econ-key">${names.map((s, i) => `<span><i style="background:${colors[i] ?? COL[i]}"></i>${esc(s)}</span>`).join('')}</div>` : '';
const seriesNames = (c: ChartSpec) => (c.series ?? []).map(s => (typeof s === 'string' ? s : s.name));

export function renderBars(el: HTMLElement, c: ChartSpec) {
  const d = c.dec ?? 1, u = c.unit ?? '', rows = c.rows ?? [];
  const vals = rows.map(r => num(r[1]));
  const mn = Math.min(0, ...vals), mx = c.max ?? Math.max(0, ...vals), span = mx - mn || 1, z = (-mn) / span * 100;
  el.innerHTML = `<div class="econ-rows">${rows.map(r => {
    const v = num(r[1]), w = Math.abs(v) / span * 100, left = v < 0 ? z - w : z, col = r[2] ? 'var(--econ-b)' : v < 0 ? 'var(--silver)' : 'var(--econ-a)';
    return `<div class="econ-row"><span>${esc(r[0])}</span><div class="econ-track">${mn < 0 ? `<span class="econ-zero" style="left:${z}%"></span>` : ''}<i style="left:${left}%;width:${Math.max(w, 0.4)}%;background:${col};border-radius:${v < 0 ? '4px 0 0 4px' : '0 4px 4px 0'}" title="${esc(r[0])}: ${fmt(v, d)}${esc(u)}"></i></div><span class="econ-n">${fmt(v, d)}${esc(u)}</span></div>`;
  }).join('')}</div>`;
}
export function renderStack(el: HTMLElement, c: ChartSpec) {
  const d = c.dec ?? 1, rows = c.rows ?? [], names = seriesNames(c);
  const mx = c.max ?? Math.max(...rows.map(r => num(r[1]) + num(r[2])));
  el.innerHTML = legend(names) + `<div class="econ-rows">${rows.map(r => `<div class="econ-row"><span>${esc(r[0])}</span><div class="econ-track stk">${[r[1], r[2]].map((v, i) => num(v) ? `<i style="width:${num(v) / mx * 100}%;background:${COL[i]};border-radius:${i ? '0 4px 4px 0' : '0'}" title="${esc(names[i])} ${esc(r[0])}: ${fmt(num(v), d)}"></i>` : '').join('')}</div><span class="econ-n">${fmt(num(r[1]) + num(r[2]), d)}</span></div>`).join('')}</div>`;
}
export function renderPair(el: HTMLElement, c: ChartSpec) {
  const d = c.dec ?? 1, u = c.unit ?? '', rows = c.rows ?? [], names = seriesNames(c);
  const mx = c.max ?? Math.max(...rows.flatMap(r => [num(r[1]), num(r[2])]));
  el.innerHTML = legend(names) + `<div class="econ-rows">${rows.map(r => `<div class="econ-row"><span>${esc(r[0])}</span><div class="econ-track two">${[r[1], r[2]].map((v, i) => `<i style="width:${Math.max(num(v), 0) / mx * 100}%;background:${COL[i]};border-radius:0 4px 4px 0" title="${esc(names[i])} ${esc(r[0])}: ${fmt(num(v), d)}${esc(u)}"></i>`).join('')}</div><span class="econ-n two">${fmt(num(r[1]), d)}<br>${fmt(num(r[2]), d)}</span></div>`).join('')}</div>`;
}
export function niceTicks(ymin: number, ymax: number): number[] {
  const st = (ymax - ymin) / 4, p = 10 ** Math.floor(Math.log10(st || 1));
  const m = [1, 2, 2.5, 5, 10].find(k => k * p >= st)! * p, out: number[] = [];
  for (let v = Math.ceil(ymin / m) * m; v <= ymax + 1e-9; v += m) out.push(+v.toFixed(6));
  return out;
}
function svgBox(c: ChartSpec) {
  const box = document.createElement('div'); box.className = 'econ-svg'; if (c.h) box.style.height = c.h + 'px';
  return box;
}
export function renderLine(el: HTMLElement, c: ChartSpec) {
  const series = (c.series ?? []).filter((s): s is Exclude<typeof s, string> => typeof s !== 'string');
  const box = svgBox(c); el.innerHTML = legend(series.map(s => s.name), series.map(s => s.color)); el.append(box);
  const d = c.dec ?? 1, u = c.unit ?? '';
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight, L = 42, R = 18, T = 22, B = 30;
    if (!W || !H) return;
    const xs = series[0]!.pts.map(p => p[0]), all = series.flatMap(s => s.pts.map(p => p[1] ?? 0));
    const ymin = c.ymin ?? Math.min(0, ...all), ymax = c.ymax ?? Math.max(...all) * 1.12;
    const x = (i: number) => L + i * (W - L - R) / Math.max(1, xs.length - 1), y = (v: number) => T + (H - T - B) * (1 - (v - ymin) / (ymax - ymin));
    let s = '';
    (c.ticks ?? niceTicks(ymin, ymax)).forEach(t => { s += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="var(--hair)"/><text x="${L - 6}" y="${y(t) + 4}" text-anchor="end">${fmt(t, c.tdec ?? 0)}</text>`; });
    const every = W < 520 ? Math.ceil(xs.length / 5) : 1;
    xs.forEach((l, i) => { if (i % every === 0 || i === xs.length - 1) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(l)}</text>`; });
    series.forEach((se, k) => {
      const col = se.color ?? COL[k]!; let path = '', pen = false;
      se.pts.forEach((p, i) => { if (p[1] == null) { pen = false; return; } path += `${pen ? 'L' : 'M'}${x(i)},${y(p[1])}`; pen = true; });
      s += `<path d="${path}" fill="none" stroke="${col}" stroke-width="2"${se.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
      se.pts.forEach((p, i) => {
        if (p[1] == null) return;
        const hot = c.hot?.includes(i);
        s += `<circle data-k="${k}" data-i="${i}" cx="${x(i)}" cy="${y(p[1])}" r="${hot ? 6 : 4.5}" fill="${hot ? 'var(--econ-b)' : col}" stroke="var(--obsidian)" stroke-width="2"/>`;
        if (c.labels === 'all' || (Array.isArray(c.labels) && c.labels.includes(i))) s += `<text x="${x(i)}" y="${y(p[1]) - 12}" text-anchor="middle" class="v">${fmt(p[1], d)}</text>`;
      });
    });
    box.innerHTML = `<svg role="img" aria-label="${esc(c.aria ?? '')}">${s}</svg>`;
    box.querySelectorAll<SVGCircleElement>('circle').forEach(ci => { const se = series[+ci.dataset.k!]!, p = se.pts[+ci.dataset.i!]!; hover(box, ci, `${se.name ? se.name + ', ' : ''}${p[0]}: ${fmt(p[1] ?? 0, d)}${u}`); });
  };
  new ResizeObserver(draw).observe(box);
}
export function renderCols(el: HTMLElement, c: ChartSpec) {
  const box = svgBox(c); el.innerHTML = ''; el.append(box);
  const d = c.dec ?? 1, u = c.unit ?? '', rows = c.rows ?? [];
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight, L = 8, R = 8, T = 30, B = 28;
    if (!W || !H) return;
    const mx = c.max ?? Math.max(...rows.map(r => num(r[1]))) * 1.08, bw = (W - L - R) / rows.length;
    let s = '';
    rows.forEach((r, i) => {
      const v = num(r[1]), h = (H - T - B) * Math.max(v, 0) / mx, x = L + i * bw + bw * 0.16, w = bw * 0.68, yy = H - B - h;
      s += `<path data-i="${i}" d="M${x},${H - B}V${yy + 4}q0,-4 4,-4h${Math.max(w - 8, 0)}q4,0 4,4V${H - B}Z" fill="${r[2] ? 'var(--econ-b)' : 'var(--econ-a)'}" opacity="${r[3] ? 0.55 : 1}"/>`;
      if (W >= 480 || rows.length <= 8 || i % 2 === 0 || r[2]) s += `<text x="${x + w / 2}" y="${yy - 8}" text-anchor="middle" class="v">${W < 480 && v >= 1000 ? fmt(v / 1000, 1) + 'k' : fmt(v, d)}</text>`;
      const lab = String(r[0]);
      s += `<text x="${x + w / 2}" y="${H - 8}" text-anchor="middle">${esc(W < 480 && lab.length > 4 ? lab.replace(/^20/, "'") : lab)}</text>`;
    });
    s += `<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="var(--hair)"/>`;
    box.innerHTML = `<svg role="img" aria-label="${esc(c.aria ?? '')}">${s}</svg>`;
    box.querySelectorAll<SVGPathElement>('path[data-i]').forEach(p => { const r = rows[+p.dataset.i!]!; hover(box, p, `${r[0]}: ${fmt(num(r[1]), d)}${u}`); });
  };
  new ResizeObserver(draw).observe(box);
}

const RENDER = { bars: renderBars, stack: renderStack, pair: renderPair, line: renderLine, cols: renderCols } as const;

export function renderChart(el: HTMLElement) {
  try {
    const c = JSON.parse(el.dataset.chart ?? '') as ChartSpec;
    RENDER[c.type](el, c);
    el.dataset.rendered = c.type;
  } catch {
    el.textContent = 'No se pudo dibujar el gráfico.';
    el.dataset.rendered = 'error';
  }
}

if (typeof document !== 'undefined') document.querySelectorAll<HTMLElement>('[data-chart]').forEach(renderChart);
