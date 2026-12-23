import { expect, test } from '@playwright/test';

// BLS-CP-EST-001: calculadora de índice académico con la escala de la UTP.
test('índice académico: ejemplo de la página, acumulado y validación', async ({ page }) => {
  await page.goto('/educacion/indice-academico-universitario/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  const letters = page.locator('[name="letter"]'), credits = page.locator('[name="credits"]');
  await letters.nth(0).selectOption('A'); await credits.nth(0).fill('4');
  await letters.nth(1).selectOption('B'); await credits.nth(1).fill('3');
  await letters.nth(2).selectOption('C'); await credits.nth(2).fill('3');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  const result = page.locator('[data-result]');
  await expect(result).toContainText('Índice del semestre: 2.10 (equivale a B)');
  await page.locator('[name="prevIndex"]').fill('1.8');
  await page.locator('[name="prevCredits"]').fill('30');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(result).toContainText('Índice acumulado: 1.88 (equivale a B)');
  await page.locator('[name="prevCredits"]').fill('');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(page.locator('[data-error]')).toContainText('los dos vacíos');
  expect(requests).toEqual([]);
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
});
