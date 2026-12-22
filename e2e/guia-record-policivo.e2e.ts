import { expect, test } from '@playwright/test';

// BLS-CP-EXP-001: la guía responde primero, con su tabla, su fecha de verificación y sus fuentes.
test('guía record-policivo: respuesta, tabla, fecha y fuentes', async ({ page }) => {
  await page.goto('/guias/record-policivo-panama/');
  await expect(page.locator('h1')).toContainText("Récord policivo");
  await expect(page.locator('#tabla-record tbody tr').first()).toBeVisible();
  await expect(page.getByText(/Verificado el 22 de diciembre de 2026/).first()).toBeVisible();
  await expect(page.locator('#fuentes')).toBeVisible();
  expect(await page.locator('.source-list a[href^="https://"]').count()).toBeGreaterThan(0);
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});

test('guía record-policivo: cabe en un teléfono sin desbordar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/guias/record-policivo-panama/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
