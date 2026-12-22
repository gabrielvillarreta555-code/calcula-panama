import { test, expect, type Page } from '@playwright/test';

// BLS-CP-EXP-001: las seis páginas cotidianas aprobadas se prueban también en Firefox, WebKit (Safari) y WebKit iPhone
// con playwright.browsers.config.ts, y en Chromium con la configuración principal. Solo APIs estándar.
const ORIGIN = 'http://127.0.0.1:4329';
function watch(page: Page) {
  const errors: string[] = [], external: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', r => { const o = new URL(r.url()).origin; if (o !== ORIGIN && !o.startsWith('data:')) external.push(o); });
  return { errors, external };
}
const noOverflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);

const GUIDES = [
  { path: '/guias/pasaporte-panameno-costo-y-requisitos/', h1: 'Pasaporte', table: '#tabla-pasaporte', fact: 'B/.100.00' },
  { path: '/guias/record-policivo-panama/', h1: 'Récord policivo', table: '#tabla-record', fact: '30 días' },
  { path: '/guias/becas-ifarhu-2027/', h1: 'Becas del IFARHU', table: '#tabla-becas', fact: '4.5 de 5.0' },
  { path: '/guias/tarifa-de-agua-idaan/', h1: 'Tarifa de agua', table: '#tabla-agua-m3', fact: 'B/.0.21' },
  { path: '/guias/permiso-de-construccion-panama/', h1: 'Permiso de construcción', table: '#tabla-permisos-mupa', fact: 'Esto aplica solo al distrito de Panamá' }
];

for (const g of GUIDES) {
  test(`guía ${g.path}: dato principal, tabla, fecha, fuentes y pendientes sin errores`, async ({ page }) => {
    const w = watch(page);
    await page.goto(g.path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText(g.h1);
    await expect(page.getByText(g.fact).first()).toBeVisible();
    await expect(page.locator(`${g.table} tbody tr`).first()).toBeVisible();
    await expect(page.getByText(/Verificado el 22 de diciembre de 2026/).first()).toBeVisible();
    await expect(page.locator('#fuentes')).toBeVisible();
    await expect(page.locator('#pendiente')).toBeVisible();
    expect(await page.locator('link[rel=canonical]').getAttribute('href')).toBe(`https://calculapanama.com${g.path}`);
    expect(await noOverflow(page)).toBe(true);
    await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
    expect(w.errors).toEqual([]); expect(w.external).toEqual([]);
  });
}

test('calculadora de materiales: ejemplo, desperdicio y validación sin errores', async ({ page }) => {
  const w = watch(page);
  await page.goto('/vivienda/materiales-para-paredes/');
  await expect(page.locator('h1')).toHaveCount(1);
  await page.locator('[name="length"]').fill('4');
  await page.locator('[name="height"]').fill('2,5');
  await page.locator('[name="openings"]').fill('1');
  await page.locator('[name="block"]').selectOption('6');
  await page.locator('[name="faces"]').selectOption('2');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  const result = page.locator('[data-result]');
  await expect(result).toContainText('Bloques de 6 pulgadas: 108');
  await expect(result).toContainText('6 sacos');
  await expect(result).toContainText('17.82 pie³');
  await page.locator('[name="waste"]').fill('10');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(result).toContainText('Bloques de 6 pulgadas: 119');
  await expect(result).toContainText('7 sacos');
  await page.locator('[name="openings"]').fill('10');
  await page.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(page.locator('[data-error]')).toContainText('Puertas y ventanas');
  expect(await noOverflow(page)).toBe(true);
  await expect(page.locator('html')).not.toHaveAttribute('data-ads', 'loaded');
  expect(w.errors).toEqual([]); expect(w.external).toEqual([]);
});
