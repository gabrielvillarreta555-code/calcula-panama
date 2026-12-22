import { test, expect, devices } from '@playwright/test';

// BLS-CP-EXP-001: las seis páginas cotidianas en un teléfono Android emulado (Pixel 7, Chromium, táctil).
const { defaultBrowserType: _ignored, ...pixel } = devices['Pixel 7'];
test.use(pixel);

const PAGES = ['/guias/pasaporte-panameno-costo-y-requisitos/', '/guias/record-policivo-panama/', '/guias/becas-ifarhu-2027/', '/guias/tarifa-de-agua-idaan/', '/guias/permiso-de-construccion-panama/', '/vivienda/materiales-para-paredes/'];

for (const path of PAGES) {
  test(`Android: ${path} cabe en la pantalla y no tiene errores`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    expect(errors).toEqual([]);
  });
}

test('Android: la calculadora de materiales responde al toque', async ({ page }) => {
  await page.goto('/vivienda/materiales-para-paredes/');
  await page.locator('[name="length"]').fill('3');
  await page.locator('[name="height"]').fill('2');
  await page.getByRole('button', { name: 'Calcular', exact: true }).tap();
  await expect(page.locator('[data-result]')).toContainText('72');
});
