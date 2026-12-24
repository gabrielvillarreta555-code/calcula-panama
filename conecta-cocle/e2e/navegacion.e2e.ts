import { test, expect } from '@playwright/test';
import { fijarHoy, PRODUCCION } from './ayuda';

test.beforeEach(async ({ page }) => fijarHoy(page));

test('la portada carga con el aviso de prueba y los 12 negocios ficticios', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('h1')).toContainText('Penonomé');
  await expect(page.locator('[data-aviso-prueba]')).toContainText('ficticios');
  await expect(page.locator('[data-resultados] > li:visible')).toHaveCount(12);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
});

test('el menú lleva a cada sección', async ({ page, isMobile }) => {
  await page.goto('');
  for (const [texto, titulo] of [['Categorías', 'Categorías'], ['Sectores', 'Sectores'], ['Registra tu negocio', 'Registra tu negocio gratis'], ['Mapa', '¿Qué buscas en Penonomé?'], ['Buscar', 'Te decimos quién lo tiene']] as const) {
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: texto }).click();
    await expect(page.locator('h1')).toContainText(titulo);
  }
  test.info().annotations.push({ type: 'dispositivo', description: isMobile ? 'móvil' : 'escritorio' });
});

test('de la portada a una ficha y de vuelta por las migas', async ({ page }) => {
  await page.goto('');
  await page.getByRole('link', { name: 'Ferretería El Tornillo (ejemplo)' }).click();
  await expect(page).toHaveURL(/negocios\/ferreteria-tornillo-ejemplo\/$/);
  await expect(page.locator('h1')).toHaveText('Ferretería El Tornillo (ejemplo)');
  await page.getByRole('navigation', { name: 'Ruta de navegación' }).getByRole('link', { name: 'Ferreterías y construcción' }).click();
  await expect(page.locator('h1')).toHaveText('Ferreterías y construcción en Penonomé');
  await page.getByRole('navigation', { name: 'Ruta de navegación' }).getByRole('link', { name: 'Inicio' }).click();
  await expect(page).toHaveURL(/conecta-cocle\/$/);
});

test('categorías y sectores sin negocios no generan páginas vacías', async ({ page }) => {
  await page.goto('categorias/');
  await expect(page.locator('.mosaico a')).toHaveCount(12);
  await page.goto('sectores/');
  await expect(page.locator('.mosaico a')).toHaveCount(6);
  await expect(page.locator('.mosaico')).toContainText('Toabré');
  const r = await page.goto('sectores/toabre/');
  expect(r?.status()).toBe(404);
});

test('pie con políticas y la página 404', async ({ page }) => {
  await page.goto('');
  await page.getByRole('link', { name: 'Privacidad' }).click();
  await expect(page.locator('h1')).toHaveText('Política de privacidad');
  await expect(page.locator('main')).toContainText('Ley 81 de 2019');
  await page.getByRole('link', { name: 'Términos de uso' }).click();
  await expect(page.locator('h1')).toHaveText('Términos de uso');
  const r = await page.goto('no-existe/');
  expect(r?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('No encontramos esta página');
});

test('producción: sin negocios ficticios, sin aviso de prueba e indexable', async ({ page }) => {
  await page.goto(PRODUCCION);
  await expect(page.locator('[data-aviso-prueba]')).toHaveCount(0);
  await expect(page.locator('main')).toContainText('Estamos sumando los primeros negocios de Penonomé');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
  const robots = await (await page.request.get(`${PRODUCCION}robots.txt`)).text();
  expect(robots).toContain('Sitemap:');
  const r = await page.request.get(`${PRODUCCION}negocios/panaderia-la-espiga-ejemplo/`);
  expect(r.status()).toBe(404);
});
