import { test, expect } from '@playwright/test';

// CP-ED-001: cinco guías de crédito. HTML, SEO, cifras de los ejemplos, enlaces a calculadoras y móvil.
const SITE = 'https://calculapanama.com';
const GUIDES = [
  { slug: 'deuda-con-tarjetas-de-credito-en-panama', h1: 'Aumenta la deuda con tarjetas de crédito en Panamá: cifras y evolución', text: ['2,924 millones', '+6.87%', '3.7%'], tool: '/finanzas/tarjeta-de-credito/' },
  { slug: 'interes-de-tarjeta-de-credito-en-panama', h1: '¿Cuánto interés cobra una tarjeta de crédito en Panamá?', text: ['21.9%', 'B/. 18.25', '24.2%'], tool: '/finanzas/tarjeta-de-credito/' },
  { slug: 'pagar-solo-el-minimo-de-la-tarjeta', h1: '¿Qué pasa si solo pagas el mínimo de tu tarjeta de crédito?', text: ['13 años y 1 mes', 'B/. 1,995.17', 'B/. 69.90'], tool: '/finanzas/tarjeta-de-credito/' },
  { slug: 'cuanto-cuesta-financiar-un-auto-en-panama', h1: '¿Cuánto cuesta financiar un automóvil en Panamá?', text: ['B/. 389.03', 'B/. 400.01', 'B/. 30,509.93'], tool: '/vehiculos/financiamiento-de-auto/' },
  { slug: 'como-calcular-los-intereses-de-una-deuda', h1: '¿Cómo calcular los intereses de una deuda bancaria?', text: ['B/. 161.34', 'B/. 808.08', '10.47%'], tool: '/finanzas/calculadora-prestamos/' }
];

for (const g of GUIDES) {
  test(`${g.slug}: contenido, SEO, enlaces y móvil`, async ({ page, request }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(`/guias/${g.slug}/`);
    await expect(page.locator('h1')).toHaveText(g.h1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/guias/${g.slug}/`);
    for (const t of g.text) await expect(page.locator('main'), t).toContainText(t);
    await expect(page.locator(`main a[href="${g.tool}"]`).first()).toBeVisible();
    await expect(page.locator('#fuentes')).toBeVisible();
    await expect(page.locator('main')).toContainText('Actualizado el 2 de diciembre de 2026');
    const types = await page.locator('script[type="application/ld+json"]').evaluateAll(s => s.map(x => JSON.parse(x.textContent ?? '{}')['@type']));
    expect(types).toEqual(expect.arrayContaining(['BreadcrumbList', 'FAQPage']));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(errors).toEqual([]);
    for (const map of ['/sitemap.xml', '/sitemap-0.xml']) expect(await (await request.get(map)).text()).toContain(`${SITE}/guias/${g.slug}/`);
  });
}

test('las guías aparecen en el índice de guías y en el buscador', async ({ page }) => {
  await page.goto('/guias/');
  for (const g of GUIDES) await expect(page.locator(`a[href="/guias/${g.slug}/"]`).first()).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.locator('[data-open]').first().click();
  await page.locator('[data-search="overlay"]').fill('minimo tarjeta');
  await expect(page.locator('[data-results="overlay"] a[href="/guias/pagar-solo-el-minimo-de-la-tarjeta/"]')).toBeVisible();
});
