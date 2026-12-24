import { expect, test } from '@playwright/test';

test('guía INADEH: respuesta, pasos, fecha y fuentes', async ({ page }) => {
  await page.goto('/guias/cursos-gratis-inadeh/');
  await expect(page.locator('h1')).toContainText('INADEH');
  await expect(page.locator('#paso-a-paso + ol li')).toHaveCount(5);
  await expect(page.getByText(/Verificado el 24 de diciembre de 2026/).first()).toBeVisible();
  await expect(page.locator('#fuentes')).toBeVisible();
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});

test('guía INADEH: cabe en un teléfono sin desbordar', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/guias/cursos-gratis-inadeh/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
