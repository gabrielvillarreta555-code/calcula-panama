import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { PRODUCCION } from './ayuda';

// Conecta Agro dentro de Conecta Coclé (BLS-CC-AGRO-001), en borrador: las páginas /agro/ solo existen en la
// compilación de prueba, con datos ficticios. En producción no debe haber ninguna.
const capturar = (page: import('@playwright/test').Page, proyecto: string, nombre: string, completa = true) =>
  page.screenshot({ path: `test-results/capturas-agro-paginas/${proyecto}/${nombre}.png`, fullPage: completa });

test.describe('Conecta Agro · páginas de prueba', () => {
  test('portada con aviso de borrador y los cuatro botones grandes', async ({ page }, info) => {
    const errores: string[] = [];
    page.on('pageerror', e => errores.push(e.message));
    await page.goto('agro/');
    await expect(page.locator('h1')).toHaveText('Compra y vende del campo sin dar vueltas');
    await expect(page.locator('[data-agro-aviso]')).toContainText('Ningún nombre, teléfono, cantidad ni precio es real');
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
    for (const t of ['Quiero comprar', 'Quiero vender', 'Busco transporte', 'Te ayudo a publicar']) await expect(page.getByRole('link', { name: t })).toBeVisible();
    await capturar(page, info.project.name, '1-portada');
    expect(errores).toEqual([]);
  });

  test('disponible: buscar maíz nuevo deja la oferta de Toabré y el mensaje de WhatsApp', async ({ page }, info) => {
    await page.goto('agro/disponible/?q=busco%20ma%C3%ADz%20nuevo');
    const visibles = page.locator('[data-agro-item]:visible');
    await expect(visibles).toHaveCount(1);
    await expect(visibles.first()).toContainText('Toabré, Penonomé');
    await expect(page.locator('[data-agro-entendi]')).toContainText('maíz nuevo');
    await capturar(page, info.project.name, '2-disponible-maiz-nuevo');
    await visibles.first().getByRole('button', { name: 'Escribir por WhatsApp' }).click();
    await expect(page.locator('[data-agro-dialogo-texto]')).toContainText('Ref. OF-001');
    await expect(page.locator('[data-agro-dialogo-numero]')).toContainText('no existe');
    await capturar(page, info.project.name, '3-mensaje-whatsapp', false);
  });

  test('lo vendido y lo vencido no aparecen', async ({ page }) => {
    await page.goto('agro/disponible/');
    await expect(page.locator('[data-id="OF-013"]')).toHaveCount(0);
    await expect(page.locator('[data-id="OF-014"]')).toHaveCount(0);
  });

  test('«tengo yuca» lleva a lo que se busca', async ({ page }, info) => {
    await page.goto('agro/disponible/');
    await page.getByLabel('¿Qué buscas o qué tienes?').fill('tengo yuca');
    await page.getByRole('button', { name: 'Buscar', exact: true }).click();
    await expect(page).toHaveURL(/agro\/se-busca\//);
    await expect(page.locator('[data-agro-item]:visible')).toHaveCount(1);
    await expect(page.locator('[data-agro-item]:visible').first()).toContainText('Fonda');
    await capturar(page, info.project.name, '4-se-busca-yuca');
  });

  test('transporte, directorio por distrito y filtro de grupo', async ({ page }, info) => {
    await page.goto('agro/disponible/?q=transporte');
    await expect(page.locator('[data-agro-item]:visible')).toHaveCount(2);
    await capturar(page, info.project.name, '5-transporte');
    await page.goto('agro/productores/');
    await page.getByLabel('Distrito').selectOption('Penonomé');
    await expect(page.locator('[data-agro-item]:visible')).toHaveCount(4);
    await capturar(page, info.project.name, '6-productores-penonome');
    await page.goto('agro/disponible/');
    await page.getByRole('button', { name: /Huevos y aves/ }).click();
    await expect(page.locator('[data-agro-item]:visible')).toHaveCount(1);
  });

  test('te ayudo a publicar: arma el mensaje con AUTORIZO', async ({ page }, info) => {
    await page.goto('agro/publicar/');
    await page.getByLabel('2. ¿Qué producto?').selectOption('otoe');
    await page.getByLabel('3. ¿Cuánto?').fill('5');
    await page.getByLabel('4. Distrito').selectOption('La Pintada');
    await page.getByLabel('Corregimiento').fill('El Harino');
    await page.getByLabel('Se recoge en la finca').check();
    await page.getByRole('button', { name: 'Preparar mensaje' }).click();
    await expect(page.locator('[data-agro-texto]')).toContainText('CONECTA-AGRO-1');
    await expect(page.locator('[data-agro-texto]')).toContainText('5 quintal');
    await expect(page.locator('[data-agro-texto]')).toContainText('AUTORIZO');
    await capturar(page, info.project.name, '7-publicar');
  });

  test('accesibilidad sin fallas graves en las cinco páginas', async ({ page }) => {
    for (const ruta of ['agro/', 'agro/disponible/', 'agro/se-busca/', 'agro/productores/', 'agro/publicar/']) {
      await page.goto(ruta);
      const r = await new AxeBuilder({ page }).analyze();
      expect(r.violations.filter(v => ['serious', 'critical'].includes(v.impact ?? '')).map(v => `${ruta}: ${v.id}`)).toEqual([]);
    }
  });

  test('en producción no existe ninguna página de Conecta Agro', async ({ request }) => {
    for (const ruta of ['agro/', 'agro/disponible/', 'agro/publicar/']) {
      const r = await request.get(`${PRODUCCION}${ruta}`);
      expect(r.status(), ruta).toBe(404);
    }
  });
});
