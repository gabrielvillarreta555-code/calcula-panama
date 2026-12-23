import { test, expect, devices } from '@playwright/test';

// BLS-CP-EST-001: la guía de admisión en un Android emulado (Pixel 7), con capturas para revisión.
const { defaultBrowserType: _ignored, ...pixel } = devices['Pixel 7'];
test.use(pixel);

test('Android: admisión UP 2027 cabe en la pantalla', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/guias/admision-universidad-de-panama-2027/');
  await expect(page.locator('h1')).toBeVisible();
  await page.screenshot({ path: 'capturas/estudiantes/admision-up-1-inicio.jpg', type: 'jpeg', quality: 70 });
  await page.locator('#tabla-admision').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'capturas/estudiantes/admision-up-2-calendario.jpg', type: 'jpeg', quality: 70 });
  await page.screenshot({ path: 'capturas/estudiantes/admision-up-3-pagina-completa.jpg', type: 'jpeg', quality: 70, fullPage: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
});

test('Android: la tabla del calendario no se corta en la pantalla', async ({ page }) => {
  await page.goto('/guias/admision-universidad-de-panama-2027/');
  const wrap = page.locator('#tabla-admision').locator('xpath=..');
  expect(await wrap.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});
