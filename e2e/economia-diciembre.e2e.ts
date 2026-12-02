import { test, expect } from '@playwright/test';

// CP-ED-DIC-001: deuda con tarjetas y Ley 64 en Economía. Lectura continua, gráficas, portada IA identificada y móvil.
const SITE = 'https://calculapanama.com';
const ARTICLES = [
  { slug: 'deuda-con-tarjetas-de-credito', h1: 'La deuda con tarjetas de crédito en Panamá supera los 3,000 millones de dólares', charts: 2, text: ['3,082.6 millones', '8.75 %', 'APC Experian'] },
  { slug: 'ley-64-descuentos-de-diciembre', h1: 'Ley 64: por qué algunos trabajadores reciben más dinero en diciembre en Panamá', charts: 1, text: ['Ley 64 del 18 de diciembre de 1961', '650 balboas', 'Superintendencia de Bancos'] }
];

for (const a of ARTICLES) {
  test(`${a.slug}: lectura continua, gráficas, portada IA y móvil`, async ({ page, request }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(`/economia/${a.slug}/`);
    await expect(page.locator('h1')).toHaveText(a.h1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/economia/${a.slug}/`);
    for (const t of a.text) await expect(page.locator('main'), t).toContainText(t);
    // Sin tarjetas de cifras ni subtítulos dentro del cuerpo: solo prosa y gráficas.
    await expect(page.locator('.econ .figs')).toHaveCount(0);
    await expect(page.locator('.econ > h2')).toHaveCount(0);
    await expect(page.locator('[data-chart][data-rendered="bars"]')).toHaveCount(a.charts);
    // Portada: ilustración IA en AVIF/WebP, con alt y pie que lo declaran.
    const img = page.locator('.econ-photo img');
    await expect(img).toHaveAttribute('alt', /ilustración generada con IA/);
    expect(await img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.econ-photo figcaption')).toContainText('Ilustración generada con IA');
    await expect(page.locator('.econ-method')).toContainText('Metodología y fuentes');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
    expect(await (await request.get('/sitemap-0.xml')).text()).toContain(`${SITE}/economia/${a.slug}/`);
  });
}

// CP-ED-DIC-002: factura eléctrica, subsidio de combustible y pagos a jubilados.
const LOTE2 = [
  { slug: 'nueva-factura-electrica-2027', charts: 1, text: ['ENSA, EDEMET y EDECHI', '60 kWh', 'línea 183'] },
  { slug: 'subsidio-de-combustible-diciembre-2026', charts: 2, text: ['MEF-RES-2026-3788', 'B/.0.93', 'B/.216.80'] },
  { slug: 'pagos-jubilados-css-diciembre-2026', charts: 0, text: ['jueves 3 de diciembre', 'lunes 21', 'pendientes de confirmación'] }
];
for (const a of LOTE2) {
  test(`${a.slug}: lectura continua, gráficas, fuentes y móvil`, async ({ page, request }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(`/economia/${a.slug}/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/economia/${a.slug}/`);
    for (const t of a.text) await expect(page.locator('main'), t).toContainText(t);
    await expect(page.locator('.econ .figs')).toHaveCount(0);
    await expect(page.locator('.econ > h2')).toHaveCount(0);
    await expect(page.locator('[data-chart][data-rendered="bars"]')).toHaveCount(a.charts);
    await expect(page.locator('.econ-nophoto')).toContainText('Presentación editorial sin fotografía.');
    await expect(page.locator('.econ-method')).toContainText('Metodología y fuentes');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
    expect(await (await request.get('/sitemap-0.xml')).text()).toContain(`${SITE}/economia/${a.slug}/`);
  });
}

test('calendario de pagos de la CSS: cuatro fechas marcadas y legibles por lectores de pantalla', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/economia/pagos-jubilados-css-diciembre-2026/');
  const cal = page.locator('table.econ-cal');
  await expect(cal.locator('td.ach')).toHaveText([/^3/, /^18/]);
  await expect(cal.locator('td.chq')).toHaveText([/^4/, /^21/]);
  await expect(cal.locator('td.chq').last()).toContainText('21 de diciembre: cheque, segunda quincena');
  // El 1 de diciembre de 2026 cae en martes (segunda columna) y el mes cabe sin desbordar.
  await expect(cal.locator('tbody tr').first().locator('td').nth(1)).toHaveText('1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
