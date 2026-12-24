import { expect, test } from '@playwright/test';

test('guía aviso de operación: respuesta, tabla, fecha y fuentes', async ({ page }) => {
  await page.goto('/guias/aviso-de-operacion-panama/');
  await expect(page.locator('h1')).toContainText('Aviso de operación');
  await expect(page.locator('#tabla-aviso tbody tr')).toHaveCount(4);
  await expect(page.getByText(/Verificado el 24 de diciembre de 2026/).first()).toBeVisible();
  await expect(page.locator('#fuentes')).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});

test('guía aviso de operación: cabe en un teléfono sin desbordar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/guias/aviso-de-operacion-panama/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
