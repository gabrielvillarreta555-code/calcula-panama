import { expect, test } from '@playwright/test';

// BLS-CP-EXP-001: calculadora de bloques, cemento y arena con las cantidades de la Contraloría.
test('materiales para paredes: ejemplo de la página y validación', async ({ page }) => {
  await page.goto('/vivienda/materiales-para-paredes/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await page.locator('[name="length"]').fill('4');
  await page.locator('[name="height"]').fill('2.5');
  await page.locator('[name="openings"]').fill('1');
  await page.locator('[name="faces"]').selectOption('2');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  const result = page.locator('[data-result]');
  await expect(result).toContainText('108');
  await expect(result).toContainText('6 sacos');
  await expect(result).toContainText('17.82 pie³');
  await page.locator('[name="openings"]').fill('20');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(page.locator('[data-error]')).toContainText('Puertas y ventanas');
  expect(requests).toEqual([]);
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});
