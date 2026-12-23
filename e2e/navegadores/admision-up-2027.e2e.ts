import { expect, test } from '@playwright/test';

// BLS-CP-EST-001: la guía de admisión de la Universidad de Panamá en Firefox, Safari (WebKit) e iPhone.
test('admisión UP 2027 se lee y cabe en la pantalla', async ({ page }) => {
  const errors: string[] = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('/guias/admision-universidad-de-panama-2027/');
  await expect(page.locator('h1')).toContainText('Admisión a la Universidad de Panamá');
  await expect(page.locator('#tabla-admision')).toContainText('11 al 15 de enero de 2027');
  await expect(page.locator('#tabla-admision')).toContainText('1 al 6 de marzo de 2027');
  await expect(page.locator('#pendiente')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  expect(errors).toEqual([]);
});
