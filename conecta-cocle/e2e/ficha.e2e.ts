import { test, expect } from '@playwright/test';
import { fijarHoy } from './ayuda';

test.beforeEach(async ({ page }) => fijarHoy(page));

test('ficha completa: WhatsApp, Maps, fecha y confirmación', async ({ page }) => {
  await page.goto('negocios/panaderia-la-espiga-ejemplo/');
  const wa = page.getByRole('link', { name: /Escribir por WhatsApp/ });
  await expect(wa).toHaveAttribute('href', /^https:\/\/wa\.me\/50700000001\?text=Hola%2C%20vi%20Panader%C3%ADa/);
  await expect(wa).toHaveAttribute('target', '_blank');
  await expect(page.getByRole('link', { name: /Ver en Google Maps/ })).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=8.5187%2C-80.3573');
  await expect(page.locator('main')).toContainText('Última actualización');
  await expect(page.locator('main')).toContainText('10 de diciembre de 2026');
  await expect(page.locator('main')).toContainText('No es una garantía de la calidad');
  await expect(page.locator('.alerta[data-vieja]')).toBeHidden();
});

test('ajuste 4: ficha con más de 6 meses muestra el aviso', async ({ page }) => {
  await page.goto('negocios/minisuper-el-ejemplo/');
  await expect(page.locator('.alerta[data-vieja]')).toBeVisible();
  await expect(page.locator('.alerta[data-vieja]')).toContainText('más de 6 meses sin actualizar');
  await page.goto('');
  await expect(page.locator('[data-negocio="minisuper-el-ejemplo"] [data-vieja]')).toBeVisible();
  await expect(page.locator('[data-negocio="panaderia-la-espiga-ejemplo"] [data-vieja]')).toBeHidden();
});

test('el aviso se recalcula con la fecha del visitante', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-07-01T12:00:00-05:00'));
  await page.goto('negocios/panaderia-la-espiga-ejemplo/');
  await expect(page.locator('.alerta[data-vieja]')).toBeVisible();
});

test('teléfono sin WhatsApp y ficha sin contacto autorizado', async ({ page }) => {
  await page.goto('negocios/farmacia-salud-ejemplo/');
  await expect(page.getByRole('link', { name: /Llamar al/ })).toHaveAttribute('href', 'tel:+5070000005');
  await expect(page.getByRole('link', { name: /WhatsApp/ })).toHaveCount(0);
  await page.goto('negocios/tienda-moda-ejemplo/');
  await expect(page.locator('main')).toContainText('no autorizó publicar un número');
  await expect(page.locator('main')).toContainText('Todavía no confirmados');
});

test('reportar un dato incorrecto desde la ficha', async ({ page }) => {
  await page.goto('negocios/fonda-dona-ejemplo/');
  await expect(page.locator('main')).toContainText('cc-prueba-002');
  await page.locator('[data-contacto]').getByRole('link', { name: /reportar un dato incorrecto/i }).click();
  await expect(page.locator('h1')).toHaveText('Reportar un dato incorrecto');
});

test('datos estructurados de la ficha', async ({ page }) => {
  await page.goto('negocios/ferreteria-tornillo-ejemplo/');
  const bloques = await page.locator('script[type="application/ld+json"]').allTextContents();
  const datos = bloques.map(b => JSON.parse(b));
  const negocio = datos.find(d => d['@type'] === 'HardwareStore');
  expect(negocio).toBeTruthy();
  expect(negocio.address.addressRegion).toBe('Coclé');
  expect(negocio.aggregateRating).toBeUndefined();
  expect(datos.some(d => d['@type'] === 'BreadcrumbList')).toBe(true);
});
