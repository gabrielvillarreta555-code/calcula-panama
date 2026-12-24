import { expect, test } from '@playwright/test';

// Guía de carnavales 2027: fechas, lugares, presupuesto y fuentes.
test('guía carnavales: fechas, lugares, presupuesto y fuentes', async ({ page }) => {
  await page.goto('/guias/carnavales-2027-panama/');
  await expect(page.locator('h1')).toContainText('Carnavales 2027');
  await expect(page.getByText(/sábado 6 de febrero al martes 9 de febrero/).first()).toBeVisible();
  await expect(page.locator('#lugares-carnaval li')).toHaveCount(8);
  await expect(page.locator('#tabla-presupuesto-carnaval tbody tr')).toHaveCount(5);
  await expect(page.getByText(/Verificado el 24 de diciembre de 2026/).first()).toBeVisible();
  await expect(page.locator('#fuentes')).toBeVisible();
  await expect(page.locator('a[href$="/vehiculos/combustible-por-viaje/"]').first()).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});

test('guía carnavales: cabe en un teléfono sin desbordar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/guias/carnavales-2027-panama/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
