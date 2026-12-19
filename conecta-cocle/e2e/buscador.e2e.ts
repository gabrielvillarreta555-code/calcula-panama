import { test, expect } from '@playwright/test';
import { fijarHoy } from './ayuda';

test.beforeEach(async ({ page }) => { await fijarHoy(page); await page.goto(''); });

const visibles = (page: import('@playwright/test').Page) => page.locator('[data-resultados] > li:visible h3');

test('busca por producto', async ({ page }) => {
  await page.getByLabel('¿Qué necesitas?').fill('cemento');
  await expect(visibles(page)).toHaveText(['Ferretería El Tornillo (ejemplo)']);
  await expect(page.locator('[data-resumen]')).toHaveText('1 negocio registrado encontrado');
  await expect(page).toHaveURL(/\?q=cemento$/);
});

test('busca por nombre sin tildes', async ({ page }) => {
  await page.getByLabel('¿Qué necesitas?').fill('minisuper');
  await expect(visibles(page)).toHaveText(['Minisúper El Ejemplo']);
});

test('busca por categoría y por sector escritos', async ({ page }) => {
  await page.getByLabel('¿Qué necesitas?').fill('barberias');
  await expect(visibles(page)).toHaveText(['Barbería Estilo (ejemplo)']);
  await page.getByLabel('¿Qué necesitas?').fill('canaveral');
  await expect(visibles(page)).toHaveText(['Ferretería El Tornillo (ejemplo)']);
});

test('filtro de categoría', async ({ page }) => {
  await page.getByLabel('Categoría', { exact: true }).selectOption('farmacias');
  await expect(visibles(page)).toHaveText(['Farmacia Salud (ejemplo)']);
  await expect(page).toHaveURL(/categoria=farmacias/);
});

test('filtro de sector y combinación sin resultados', async ({ page }) => {
  await page.getByLabel('Sector', { exact: true }).selectOption('pajonal');
  await expect(visibles(page)).toHaveCount(2);
  await page.getByLabel('¿Qué necesitas?').fill('pan de molde');
  await expect(visibles(page)).toHaveCount(0);
  await expect(page.locator('[data-vacio]')).toBeVisible();
  await expect(page.locator('[data-resumen]')).toHaveText('0 negocios registrados encontrados');
});

test('limpiar la búsqueda devuelve todo', async ({ page }) => {
  await page.getByLabel('¿Qué necesitas?').fill('cafe');
  await expect(visibles(page)).toHaveCount(1);
  await page.getByLabel('¿Qué necesitas?').fill('');
  await expect(visibles(page)).toHaveCount(12);
  await expect(page).toHaveURL(/conecta-cocle\/$/);
});

test('una búsqueda compartida por enlace se restaura', async ({ page }) => {
  await page.goto('?q=pintura&sector=canaveral');
  await expect(page.getByLabel('¿Qué necesitas?')).toHaveValue('pintura');
  await expect(page.getByLabel('Sector', { exact: true })).toHaveValue('canaveral');
  await expect(visibles(page)).toHaveText(['Ferretería El Tornillo (ejemplo)']);
});

test('el botón Buscar funciona con Enter', async ({ page }) => {
  await page.getByLabel('¿Qué necesitas?').fill('sancocho');
  await page.getByLabel('¿Qué necesitas?').press('Enter');
  await expect(visibles(page)).toHaveText(['Fonda Doña Ejemplo']);
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('se ven todos los negocios y las fichas abren', async ({ page }) => {
    await page.goto('');
    await expect(page.locator('[data-resultados] > li')).toHaveCount(12);
    await page.getByRole('link', { name: 'Fonda Doña Ejemplo' }).click();
    await expect(page.locator('h1')).toHaveText('Fonda Doña Ejemplo');
  });
});
