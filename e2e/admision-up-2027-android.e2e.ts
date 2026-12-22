import { test, expect, devices } from '@playwright/test';

// BLS-CP-EST-001: la guía de admisión en un Android emulado (Pixel 7), con capturas para revisión.
const { defaultBrowserType: _ignored, ...pixel } = devices['Pixel 7'];
test.use(pixel);

test('Android: admisión UP 2027 cabe en la pantalla', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/guias/admision-universidad-de-panama-2027/');
  await expect(page.locator('h1')).toBeVisible();
  await page.screenshot({ path: 'test-results/estudiantes/admision-up-1-inicio.png' });
  await page.locator('#tabla-admision').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'test-results/estudiantes/admision-up-2-calendario.png' });
  await page.screenshot({ path: 'test-results/estudiantes/admision-up-3-pagina-completa.png', fullPage: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
});
