import { test, expect, devices } from '@playwright/test';

// BLS-CP-EST-001: la calculadora de índice académico en un Android emulado (Pixel 7, táctil).
const { defaultBrowserType: _ignored, ...pixel } = devices['Pixel 7'];
test.use(pixel);

test('Android: índice académico cabe en la pantalla y responde al toque', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/educacion/indice-academico-universitario/');
  await page.screenshot({ path: 'capturas/estudiantes/indice-academico-1-inicio.jpg', type: 'jpeg', quality: 70 });
  for (const i of [0, 1, 2]) { await page.locator('[name="letter"]').nth(i).selectOption('A'); await page.locator('[name="credits"]').nth(i).fill('3'); }
  await page.getByRole('button', { name: 'Calcular', exact: true }).tap();
  await expect(page.locator('[data-result]')).toContainText('3.00 (equivale a A)');
  await page.locator('[data-result]').scrollIntoViewIfNeeded();
  await page.screenshot({ path: 'capturas/estudiantes/indice-academico-2-resultado.jpg', type: 'jpeg', quality: 70 });
  await page.screenshot({ path: 'capturas/estudiantes/indice-academico-3-pagina-completa.jpg', type: 'jpeg', quality: 70, fullPage: true });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
});
