/**
 * CP-ECON-002: verificación de la sección Economía.
 * 1) Estructura: 28 investigaciones, metadatos SEO, gráficos válidos, simuladores, enlaces y fotografías con crédito.
 * 2) Verificación independiente: cada cifra derivada que publican los artículos se recalcula aquí desde los datos
 *    de origen (INEC, MEF, FMI, SBP, ACP, Acodeco) y se comprueba que el texto muestre el mismo valor redondeado.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { ECON_ARTICLES, econRelated, parseEconArticle } from '../src/lib/economia';
import { ECON_CATEGORIES, ECON_INDICATORS, ECON_PHOTOS } from '../src/data/economia';
import { niceTicks } from '../src/scripts/econ-charts';

const text = (slug: string) => { const a = ECON_ARTICLES.find(x => x.slug === slug)!; return `${a.lede} ${a.figs.flat().join(' ')} ${a.body} ${a.method}`; };
const fix = (n: number, d: number) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (a: number, b: number) => (a / b - 1) * 100;
const has = (slug: string, s: string) => expect(text(slug), `${slug} debe mostrar «${s}»`).toContain(s);
const pageExists = (path: string) => { const p = path.replace(/^\//, '').replace(/\/$/, ''); return existsSync(`src/pages/${p}.astro`) || existsSync(`src/pages/${p}/index.astro`); };

describe('estructura de la sección Economía', () => {
  it('tiene 28 investigaciones con slugs, títulos y descripciones únicos y de longitud adecuada', () => {
    expect(ECON_ARTICLES).toHaveLength(28);
    for (const key of ['slug', 'seo', 'desc', 'title'] as const) expect(new Set(ECON_ARTICLES.map(a => a[key])).size).toBe(28);
    for (const a of ECON_ARTICLES) {
      expect(a.seo.length, a.slug).toBeLessThanOrEqual(60);
      expect(a.desc.length, a.slug).toBeGreaterThanOrEqual(110);
      expect(a.desc.length, a.slug).toBeLessThanOrEqual(160);
      expect(a.slug).toMatch(/^[a-z0-9-]+$/);
      expect(ECON_CATEGORIES.map(c => c.key)).toContain(a.cat);
      expect(pageExists(a.path), a.path).toBe(true);
      expect(a.body).not.toMatch(/<h1/);
      expect(a.method).toMatch(/Metodología/);
    }
  });
  it('cada categoría tiene investigaciones y su página', () => {
    for (const c of ECON_CATEGORIES) {
      expect(ECON_ARTICLES.some(a => a.cat === c.key), c.key).toBe(true);
      expect(existsSync(`src/pages/economia/tema/${c.slug}.astro`), c.slug).toBe(true);
    }
  });
  it('incluye 53 gráficos con JSON válido y 16 simuladores', () => {
    let charts = 0, sims = 0;
    for (const a of ECON_ARTICLES) {
      for (const m of a.body.matchAll(/data-chart='([^']+)'/g)) {
        const c = JSON.parse(m[1]!);
        expect(['bars', 'stack', 'pair', 'line', 'cols'], a.slug).toContain(c.type);
        const rows = c.rows ?? c.series[0].pts;
        expect(rows.length, a.slug).toBeGreaterThan(0);
        for (const r of (c.rows ?? [])) expect(typeof r[1] === 'number' || r[1] === null, `${a.slug} ${r[0]}`).toBe(true);
        charts++;
      }
      sims += (a.body.match(/class="sim"/g) ?? []).length;
    }
    expect(charts).toBe(53);
    expect(sims).toBe(16);
  });
  it('cada gráfico tiene fuente en su pie y cada ejemplo hipotético está marcado', () => {
    for (const a of ECON_ARTICLES) {
      const figures = a.body.split('<figure class="ch">').slice(1);
      for (const f of figures) expect(f.split('</figure>')[0], a.slug).toMatch(/<figcaption>[\s\S]*(Fuente|Fuentes|cálculo)/i);
      for (const n of a.body.matchAll(/<div class="note"><b>([^<]+)<\/b>/g)) expect(n[1], a.slug).toMatch(/hipotético|dato llamativo/i);
    }
  });
  it('enlaza solo calculadoras y guías que existen', () => {
    for (const a of ECON_ARTICLES) {
      expect(a.tools.length, a.slug).toBeGreaterThan(0);
      for (const [, path] of a.tools) expect(pageExists(path), `${a.slug} → ${path}`).toBe(true);
    }
  });
  it('usa solo fotografías con crédito, licencia libre y archivos en public/', () => {
    for (const a of ECON_ARTICLES) {
      if (!a.photo) { expect(a.slug === 'cobre-panama' || !!a.nophoto, a.slug).toBe(true); continue; }
      expect(ECON_PHOTOS[a.photo], a.slug).toBeTruthy();
      expect(a.alt, a.slug).toBeTruthy();
    }
    for (const p of Object.values(ECON_PHOTOS)) {
      if (p.ai) {
        // Ilustraciones IA (CP-ED-DIC-001): procedencia registrada y texto alternativo que lo indica.
        expect(p.ai.sha256, p.key).toMatch(/^[0-9a-f]{64}$/);
        expect(p.ai.generator, p.key).toMatch(/OpenAI/);
        expect(p.page).toBe('/economia/fotografias-y-metodo/');
        for (const a of ECON_ARTICLES.filter(x => x.photo === p.key)) expect(a.alt, a.slug).toMatch(/ilustración generada con IA/);
      } else {
        expect(p.license).toMatch(/^(CC0|CC BY [34]\.0|CC BY-SA [34]\.0)$/);
        expect(p.page).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      }
      for (const w of [800, 1200]) for (const ext of ['avif', 'webp']) expect(existsSync(`public/economia/fotos/${p.key}-${w}.${ext}`), `${p.key}-${w}.${ext}`).toBe(true);
    }
    expect(readdirSync('public/economia/fotos').every(f => /\.(avif|webp)$/.test(f))).toBe(true);
  });
  it('relaciona primero la misma categoría y nunca el propio artículo', () => {
    for (const a of ECON_ARTICLES) {
      const r = econRelated(a.slug);
      expect(r).toHaveLength(3);
      expect(r.map(x => x.slug)).not.toContain(a.slug);
    }
    expect(econRelated('deuda-publica')[0]!.cat).toBe('estado');
  });
  it('los indicadores citan período y fuente', () => {
    expect(ECON_INDICATORS).toHaveLength(12);
    for (const i of ECON_INDICATORS) { expect(i.note).toBeTruthy(); expect(i.source).toMatch(/INEC|MEF|ACP|SBP|FMI/); }
  });
  it('analiza la cabecera META y separa la metodología', () => {
    const a = parseEconArticle('<!--META {"slug":"x"} --><p>cuerpo</p><!--METHOD--><h2>Metodología</h2>');
    expect(a.slug).toBe('x'); expect(a.body).toBe('<p>cuerpo</p>'); expect(a.method).toBe('<h2>Metodología</h2>');
    expect(() => parseEconArticle('<p>sin cabecera</p>')).toThrow();
  });
  it('genera marcas de eje redondas', () => {
    expect(niceTicks(0, 20)).toEqual([0, 5, 10, 15, 20]);
    expect(niceTicks(-20, 20)).toEqual([-20, -10, 0, 10, 20]);
  });
});

describe('verificación independiente de cifras derivadas', () => {
  // INEC, Avance de cifras del PIB 2025: PIB y minas y canteras en volumen encadenado (millones de balboas).
  const PIB = { 2022: 73761.5, 2023: 79047.5, 2024: 81219.6, 2025: 84752.9 } as const;
  const MIN = { 2022: 2927.8, 2023: 2583.1, 2024: 1027.3, 2025: 1061.5 } as const;
  it('Cobre Panamá', () => {
    has('cobre-panama', fix((MIN[2024] - MIN[2023]) / PIB[2023] * 100, 2).replace('-', '−'));
    expect(fix(pct(PIB[2024] - MIN[2024], PIB[2023] - MIN[2023]), 1)).toBe('4.9');
    expect(fix(pct(PIB[2023] - MIN[2023], PIB[2022] - MIN[2022]), 1)).toBe('7.9');
    expect(fix(pct(PIB[2025] - MIN[2025], PIB[2024] - MIN[2024]), 1)).toBe('4.4');
    has('cobre-panama', '["2023",7.2,7.9],["2024",2.7,4.9],["2025",4.4,4.4]');
    expect(fix(pct(MIN[2024], MIN[2023]), 1)).toBe('-60.2');
    expect(fix(MIN[2023] / PIB[2023] * 100, 1)).toBe('3.3');
    has('cobre-panama', `${fix(2797.2 / 3604.5 * 100, 1)} %`);
    expect(fix(MIN[2023] - MIN[2024], 1)).toBe('1,555.8'); has('cobre-panama', '1,555.8');
  });
  it('Canal de Panamá', () => {
    has('canal-de-panama', `${fix(2951.7 / 10570.5 * 100, 1)} %`);
    has('canal-de-panama', `${Math.round(2965 / 4.5)} dólares`);
    expect(Math.round(pct(2965, 1786))).toBe(66);
    has('canal-de-panama', '24.9 M');
    expect(Math.round(500 * 0.0497 * 10) / 10).toBe(24.9);
    expect(2372 + 591 + 2).toBe(2965);
  });
  it('Inversión extranjera', () => {
    has('inversion-extranjera', `${fix(pct(905.1, 2454.2), 1).replace('-', '−')} %`);
    expect(+(166.9 + 235.0 + 503.2).toFixed(1)).toBe(905.1);
  });
  it('Deuda pública', () => {
    has('deuda-publica', `${fix(59349.3 / 90462.6 * 100, 1)} %`);
    has('deuda-publica', `${fix(2717.6 / 18935.2 * 100, 1)} %`);
    has('deuda-publica', `${fix(pct(59349.3, 53736.7), 1)} %`);
    expect(Math.round(2717.6 / 300.1)).toBe(9);
    expect(Math.round((62777.7 - 53736.7) / 1000)).toBe(9);
    expect(Math.round(62777.7 * 0.01)).toBe(628); has('deuda-publica', '628 M');
  });
  it('Costo de vida', () => {
    expect(fix(3.02 * 208, 2)).toBe('628.16'); has('costo-de-vida', '628.16');
    has('costo-de-vida', `${fix(365.88 / (3.02 * 208) * 100, 1)} %`);
    has('costo-de-vida', `["Salario mínimo de hotel, región 1 (2.96/h)",${fix(365.88 / (2.96 * 208) * 100, 1)}]`);
    has('costo-de-vida', `["Mediana salarial (755.80)",${fix(365.88 / 755.8 * 100, 1)}]`);
    has('costo-de-vida', `${fix(365.88 / (2 * 3.02 * 208) * 100, 1)}]`);
    has('costo-de-vida', fix(360.79 - 306.03, 2));
    has('costo-de-vida', `${fix((360.79 - 306.03) / 306.03 * 100, 1)} %`);
    has('costo-de-vida', fix(306.03 / 360.79, 4));
  });
  it('Sectores productivos', () => {
    expect(+(15.5 + 1.2).toFixed(1)).toBe(16.7); expect(+(1.9 + 6.3).toFixed(1)).toBe(8.2);
    expect(+(1.0 + 2.3).toFixed(1)).toBe(3.3); expect(+(1.0 + 1.6).toFixed(1)).toBe(2.6);
    expect(Math.round(776983 / 1968748 * 10)).toBe(4);
    expect(12153 + 3367 + 220).toBe(15740); has('sectores-productivos', '15740');
  });
  it('Megaproyectos', () => {
    expect(4481 + 2137).toBeGreaterThan(6600);
    has('megaproyectos', `${fix(pct(3631.2, 4563.0), 1).replace('-', '−')} %`);
    has('megaproyectos', `${fix(pct(2717.5, 3734.5), 1).replace('-', '')} %`);
    expect(fix(755.8 / 208, 2)).toBe('3.63');
  });
  it('Crecimiento y salarios', () => {
    const cpi = [-1.6, 1.6, 2.9, 1.5, 0.8, -0.1].reduce((f, v) => f * (1 + v / 100), 1);
    expect(fix(cpi, 4)).toBe('1.0515'); has('crecimiento-y-salarios', 'F=1.05146');
    expect(fix(755.8 / cpi, 1)).toBe('718.8');
    has('crecimiento-y-salarios', `${fix(pct(755.8 / cpi, 722), 1).replace('-', '−')} %`);
    has('crecimiento-y-salarios', `+${fix(pct(18431.1, 16451.4), 1)} %`);
    has('crecimiento-y-salarios', `["2024",${fix(18010.7 / 16451.4 * 100, 1)},${fix(734.01 / (cpi / 0.999) / 722 * 100, 1)}]`);
    has('crecimiento-y-salarios', `${fix(pct(84752.9, 69405.3), 1)} %`);
  });
  it('Circulación del dinero', () => {
    has('como-circula-el-dinero', `${fix(28202.8 / 90462.6 * 100, 0)} %`);
    expect(Math.round(100 / (1 - 0.8 * 0.9 * 0.6))).toBe(176);
    expect(+(16322.8 - 222.3 - 3776.2 - 12493.3).toFixed(1)).toBe(-169.0);
  });
  it('Sistema bancario', () => {
    has('sistema-bancario', fix(27313.6 - 13586.1 - 4517.1 - 3885.6, 1));
    has('sistema-bancario', fix(1500 * ((1 + 0.219 / 12) ** 12 - 1), 2));
    expect(35375.2 / 62688.9).toBeGreaterThan(0.5);
  });
  it('Comercio internacional', () => {
    has('comercio-internacional', `${fix(16322.8 / 90462.6 * 100, 1)} %`);
    expect(+(339.9 + 980.1).toFixed(1)).toBe(1320.0);
  });
  it('Desempleo', () => {
    expect(fix(227302 / 2196050 * 100, 1)).toBe('10.4');
    has('desempleo', `${fix(227302 / 2196050 * 100, 2)} %`);
  });
  it('Finanzas públicas', () => {
    has('finanzas-publicas', `${fix(6425.8 / 10570.5 * 100, 1)} %`);
    has('finanzas-publicas', `${fix(6425.8 / 90462.6 * 100, 1)} %`);
    expect(+(3725.8 + 2951.7 + 2700.0 + 1175.2 + 17.8).toFixed(1)).toBe(10570.5);
    expect(+(4453.5 + 4233.5 + 2717.6 + 2717.5 + 800.3 + 349.3).toFixed(1)).toBe(15271.7);
    expect(400 * 12 * 0.03).toBeCloseTo(144);
  });
  it('Perspectivas y dolarización', () => {
    expect(50 * 24).toBe(1200); expect(fix(1200 / 365.88, 1)).toBe('3.3');
    expect(900 * 0.5 * 0.2).toBe(90);
  });
  it('La economía esta semana: cifras derivadas de sus fuentes', () => {
    // PIB del tercer trimestre (INEC): B/.22,297.1 M, B/.1,477.7 M más que en 2025 → 7.1 %.
    expect(fix(1477.7 / (22297.1 - 1477.7) * 100, 1)).toBe('7.1');
    // Zona Libre (ZLC): reexportaciones + importaciones = total; +20.5 % sobre B/.19,220.9 M.
    expect(fix(12415.1 + 10750.6, 1)).toBe('23,165.7'); // el total publicado (23,166.0) difiere por redondeo de los componentes
    expect(fix(pct(23166.0, 19220.9), 1)).toBe('20.5'); has('economia-de-panama-esta-semana', '20.5 %');
    // Riesgo país (EMBI): 221 − 142 = 79 puntos por debajo del promedio.
    expect(221 - 142).toBe(79); has('economia-de-panama-esta-semana', '79 puntos');
  });
  it('los indicadores de la portada coinciden con los artículos', () => {
    const all = ECON_ARTICLES.map(a => text(a.slug)).join(' ');
    for (const v of ['8.5 %', '45.8 %', '2.8 %', '755.80', '365.88', '62,778', '3.67 %', '2,965', '905']) expect(all, v).toContain(v);
  });
});

describe('integración en el sitio', () => {
  it('el menú, el colofón y el buscador enlazan Economía', () => {
    expect(readFileSync('src/components/editorial/EdMasthead.astro', 'utf8')).toContain("'/economia/'");
    expect(readFileSync('src/components/editorial/EdColophon.astro', 'utf8')).toContain("'/economia/'");
    expect(readFileSync('src/components/fx/FxHeader.astro', 'utf8')).toContain("path: '/economia/'");
    expect(readFileSync('src/lib/search-index.ts', 'utf8')).toContain('ECON_ARTICLES');
  });
});
