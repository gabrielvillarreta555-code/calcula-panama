import { expect, test } from '@playwright/test';

test('guía portabilidad: respuesta, tablas, fecha y fuentes', async ({ page }) => {
  await page.goto('/guias/portabilidad-numerica-panama/');
  await expect(page.locator('h1')).toContainText('Portabilidad');
  await expect(page.locator('#tabla-fallas tbody tr')).toHaveCount(5);
  await expect(page.getByText(/Verificado el 24 de diciembre de 2026/).first()).toBeVisible();
  await expect(page.locator('#fuentes')).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});

test('guía portabilidad: cabe en un teléfono sin desbordar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/guias/portabilidad-numerica-panama/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
