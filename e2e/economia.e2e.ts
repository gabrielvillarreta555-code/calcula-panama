import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';
import { parseEconArticle } from '../src/lib/economia-parse';
import { ECON_CATEGORIES, ECON_PHOTOS } from '../src/data/economia';
import { PUBLISHED_REGIONS } from '../src/data/regiones';

const ECON_ARTICLES = readdirSync('src/content/economia').filter(f => f.endsWith('.html')).sort().map((f, i) => { const a = parseEconArticle(readFileSync(`src/content/economia/${f}`, 'utf8')); return { ...a, n: i + 1, path: `/economia/${a.slug}/` }; });

// CP-ECON-002: sección Economía integrada en Midnight Edition. Rutas, gráficos, simuladores, SEO, menú y móvil.
const SITE = 'https://calculapanama.com';

test('portada de Economía: indicadores, categorías, 20 investigaciones y sin peticiones externas', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const external: string[] = [];
  page.on('request', r => { const u = new URL(r.url()); if (u.origin !== 'http://127.0.0.1:4329') external.push(u.origin); });
  await page.goto('/economia/');
  await expect(page.locator('h1')).toHaveText('Economía');
  await expect(page.locator('.econ-ind > div')).toHaveCount(12);
  // Una tarjeta por investigación y otra por observatorio regional publicado (CP-REG-001).
  await expect(page.locator('.econ-card')).toHaveCount(ECON_ARTICLES.length + PUBLISHED_REGIONS.length);
  await expect(page.locator('#regiones .econ-card')).toHaveCount(PUBLISHED_REGIONS.length);
  for (const c of ECON_CATEGORIES) await expect(page.locator(`a[href="/economia/tema/${c.slug}/"]`).first()).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/economia/`);
  await expect(page.locator('body')).toHaveClass(/\bed\b/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth === 0).length)).toBe(0);
  expect(external).toEqual([]);
});

for (const a of ECON_ARTICLES) {
  test(`${a.n}. ${a.slug}: gráficos, metadatos, navegación y móvil`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(a.path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(a.title);
    await expect(page).toHaveTitle(a.seo);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', a.desc);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}${a.path}`);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
    const charts = (a.body.match(/data-chart=/g) ?? []).length;
    await expect(page.locator('[data-chart][data-rendered]')).toHaveCount(charts);
    await expect(page.locator('[data-chart][data-rendered="error"]')).toHaveCount(0);
    // El reportaje de pagos de la CSS usa un calendario en HTML en lugar de un gráfico [data-chart].
    if (charts) await expect(page.locator('.econ-svg svg, .econ-rows').first()).toBeVisible();
    else await expect(page.locator('table.econ-cal')).toBeVisible();
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll(s => s.map(x => JSON.parse(x.textContent ?? '{}')['@type']));
    expect(types).toEqual(expect.arrayContaining(['Article', 'BreadcrumbList']));
    if (a.photo) await expect(page.locator('.econ-photo img')).toHaveJSProperty('complete', true);
    else await expect(page.locator('.econ-nophoto')).toBeVisible();
    for (const [, path] of a.tools) await expect(page.locator(`.econ-tools a[href="${path}"]`)).toBeVisible();
    if (a.n < ECON_ARTICLES.length) await expect(page.locator('a[rel="next"]')).toHaveAttribute('href', ECON_ARTICLES[a.n]!.path);
    if (a.n > 1) await expect(page.locator('a[rel="prev"]')).toHaveAttribute('href', ECON_ARTICLES[a.n - 2]!.path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('simuladores: valores iniciales y respuesta a los controles', async ({ page }) => {
  const cases: [string, string, string, (() => Promise<void>) | null, string | null][] = [
    ['/economia/cobre-panama/', '#ot', '2.8 %', async () => { await page.locator('#sm').fill('0'); }, '4.7 %'],
    ['/economia/canal-de-panama/', '#co', '109 %', async () => { await page.locator('#cs').selectOption('721.1'); }, '409 %'],
    ['/economia/deuda-publica/', '#dout', 'B/. 3,120 M', null, null],
    ['/economia/costo-de-vida/', '#ko', '41 %', async () => { await page.locator('#ki').fill('600'); }, '61 %'],
    ['/economia/crecimiento-y-salarios/', '#wo', '-0.4 %', null, null],
    ['/economia/megaproyectos/', '#io', 'B/. 79.94', null, null],
    ['/economia/perspectivas-2027/', '#po', 'B/. 1,200', null, null],
    ['/economia/como-circula-el-dinero/', '#mo', 'B/. 176', null, null],
    ['/economia/sistema-bancario/', '#to', 'B/. 363.56', null, null],
    ['/economia/desempleo/', '#uo', '10.76 %', async () => { await page.locator('#un').fill('0'); }, '10.35 %'],
    ['/economia/finanzas-publicas/', '#xo', 'B/. 336.00', async () => { await page.locator('#xr').fill('10'); }, 'B/. 480.00'],
    ['/economia/dolarizacion/', '#vo', '+B/. 90.00', null, null]
  ];
  for (const [path, out, initial, act, after] of cases) {
    await page.goto(path);
    await expect(page.locator(out), path).toHaveText(initial);
    if (act && after) { await act(); await expect(page.locator(out), path).toHaveText(after); }
  }
  // Entradas inválidas: el simulador avisa en vez de mostrar un resultado.
  await page.goto('/economia/costo-de-vida/');
  await page.locator('#ki').fill('0');
  await expect(page.locator('#ko')).toHaveText('—');
});

test('categorías, créditos, menú, buscador y sitemap', async ({ page, request }) => {
  for (const c of ECON_CATEGORIES) {
    await page.goto(`/economia/tema/${c.slug}/`);
    await expect(page.locator('h1')).toHaveText(c.name);
    await expect(page.locator('.econ-card')).toHaveCount(ECON_ARTICLES.filter(a => a.cat === c.key).length);
  }
  await page.goto('/economia/fotografias-y-metodo/');
  await expect(page.locator('tbody tr')).toHaveCount(Object.keys(ECON_PHOTOS).length);
  // Solo las dos portadas de CP-ED-DIC-001 son ilustraciones IA, y se identifican como tales.
  await expect(page.locator('tbody tr', { hasText: 'Ilustración IA' })).toHaveCount(2);
  // Menú de las herramientas (Midnight Functional) y cabecera editorial en escritorio.
  await page.goto('/calculadoras/salario-neto/');
  await page.locator('[data-fx-toggle="fx-menu"]').click();
  await expect(page.locator('#fx-menu a[href="/economia/"]')).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/guias/');
  await expect(page.locator('.masthead .sections a[href="/economia/"]')).toBeVisible();
  // Buscador local
  await page.locator('[data-open]').first().click();
  await page.locator('[data-search="overlay"]').fill('canal');
  await expect(page.locator('[data-results="overlay"] a[href="/economia/canal-de-panama/"]')).toBeVisible();
  const xml = await (await request.get('/sitemap.xml')).text();
  for (const p of ['/economia/', '/economia/fotografias-y-metodo/', ...ECON_ARTICLES.map(a => a.path), ...ECON_CATEGORIES.map(c => `/economia/tema/${c.slug}/`)]) expect(xml).toContain(`${SITE}${p}`);
});

test('accesibilidad básica: textos alternativos, gráficos etiquetados y controles con nombre', async ({ page }) => {
  for (const a of ECON_ARTICLES.filter(x => /class="sim"/.test(x.body)).slice(0, 12)) {
    await page.goto(a.path);
    expect(await page.locator('img:not([alt])').count(), a.slug).toBe(0);
    expect(await page.locator('.econ-svg svg:not([aria-label])').count(), a.slug).toBe(0);
    const unlabeled = await page.locator('.sim input, .sim select').evaluateAll(els => els.filter(e => !document.querySelector(`label[for="${e.id}"]`)).length);
    expect(unlabeled, a.slug).toBe(0);
  }
});

test('rendimiento: el texto de las investigaciones no viaja en el JavaScript del sitio', async ({ page, request }) => {
  for (const path of ['/', '/guias/', '/economia/', '/economia/canal-de-panama/', '/calculadoras/salario-neto/']) {
    await page.goto(path);
    const srcs = await page.locator('script[src]').evaluateAll(s => s.map(x => (x as HTMLScriptElement).src));
    let bytes = 0;
    for (const src of srcs) { const body = await (await request.get(src)).text(); bytes += body.length; expect(body, `${path} ${src}`).not.toContain('Metodología, fórmulas'); }
    expect(bytes, path).toBeLessThan(60_000);
  }
});
