import { expect, test } from '@playwright/test';

// BLS-CP-EST-001: la guía responde primero, con su tabla, su fecha de verificación y sus fuentes.
test('guía admision-up-2027: respuesta, tabla, fecha y fuentes', async ({ page }) => {
  await page.goto('/guias/admision-universidad-de-panama-2027/');
  await expect(page.locator('h1')).toContainText("Admisión a la Universidad de Panamá");
  await expect(page.locator('#tabla-admision tbody tr').first()).toBeVisible();
  await expect(page.getByText(/Verificado el 23 de diciembre de 2026/).first()).toBeVisible();
  await expect(page.locator('#fuentes')).toBeVisible();
  expect(await page.locator('.source-list a[href^="https://"]').count()).toBeGreaterThan(0);
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});

test('guía admision-up-2027: cabe en un teléfono sin desbordar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/guias/admision-universidad-de-panama-2027/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
