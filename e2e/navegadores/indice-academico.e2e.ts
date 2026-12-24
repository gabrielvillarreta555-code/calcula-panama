import { expect, test } from '@playwright/test';

// BLS-CP-EST-001: la calculadora de índice académico en Firefox, Safari (WebKit) e iPhone.
test('índice académico funciona y cabe en la pantalla', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/educacion/indice-academico-universitario/');
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('[name="letter"]').nth(0).selectOption('D');
  await page.locator('[name="credits"]').nth(0).fill('3');
  await page.locator('[name="letter"]').nth(1).selectOption('C');
  await page.locator('[name="credits"]').nth(1).fill('3');
  await page.locator('[data-remove]').nth(2).click();
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(page.locator('[data-result]')).toContainText('0.50');
  await expect(page.locator('[data-result]')).toContainText('condicional');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
});
