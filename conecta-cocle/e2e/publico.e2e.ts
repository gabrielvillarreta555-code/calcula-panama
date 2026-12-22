// Conecta Coclé 0.4 en el navegador real (datos de prueba): lugares de OpenStreetMap marcados como
// «dato público sin verificar», precios oficiales de referencia, botón para reclamar y crédito de la licencia.
import { test, expect } from '@playwright/test';
import { fijarHoy, PRODUCCION } from './ayuda';

test.beforeEach(async ({ page }) => fijarHoy(page));

test('«¿Dónde compro buen maíz?» muestra lo comprobado y, aparte, lugares que podrían tenerlo', async ({ page }) => {
  await page.goto(`?q=${encodeURIComponent('¿Dónde compro buen maíz?')}`);
  const zona = page.locator('[data-necesidades]');
  await expect(zona.locator('.necesidad').first()).toHaveAttribute('data-producto', 'maiz');
  const posibles = zona.locator('[data-posibles]');
  await expect(posibles).toBeVisible();
  await expect(posibles).toContainText('No sabemos si lo tienen hoy');
  await expect(posibles.getByRole('link', { name: 'Agro El Surco (ficticio)' })).toHaveAttribute('href', /lugares\/agro-el-surco-ejemplo\/$/);
  await expect(posibles).toContainText('Dato público sin verificar');
  await expect(posibles).not.toContainText('Agropecuaria Reclamada', { useInnerText: true });
  await expect(posibles).toContainText('colaboradores de OpenStreetMap');
  // Las fichas públicas nunca se cuelan entre las ofertas comprobadas.
  await expect(zona.locator('.oferta', { hasText: 'Agro El Surco' })).toHaveCount(0);
  await expect(zona.locator('[data-precio-oficial="maiz"]')).toContainText('No es el precio de una tienda');
});

test('si solo hay datos públicos, lo dice y no inventa una oferta', async ({ page }) => {
  await page.goto(`?q=${encodeURIComponent('¿dónde arreglan bicicletas?')}`);
  const zona = page.locator('[data-necesidades]');
  await expect(zona.locator('.necesidad').first()).toContainText('Todavía no tenemos un lugar comprobado');
  await expect(zona.locator('.oferta')).toHaveCount(0);
  await expect(zona.locator('[data-posibles]')).toContainText('Bicis Ejemplo (ficticio)');
});

test('la ficha pública avisa, da su fuente y permite reclamarla o corregirla, sin teléfonos', async ({ page }) => {
  await page.goto('lugares/agro-el-surco-ejemplo/');
  await expect(page.locator('[data-sello-publico]')).toContainText('Dato público sin verificar');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.getByRole('heading', { name: 'Qué podría tener' })).toBeVisible();
  await expect(page.getByText('No sabemos si este lugar las tiene hoy')).toBeVisible();
  await expect(page.getByText('lun a sáb 07:00-17:00; dom cerrado')).toBeVisible();
  await expect(page.locator('[data-enlace-osm]')).toHaveAttribute('href', 'https://www.openstreetmap.org/node/900000001');
  await expect(page.locator('[data-boton-reclamar]')).toHaveAttribute('href', /reclamar\/\?id=pp-agro-surco$/);
  await expect(page.locator('a[href^="tel:"], a[href*="wa.me"][data-contacto]')).toHaveCount(0);
});

test('una ficha pública vieja lo advierte', async ({ page }) => {
  await page.goto('lugares/ferreteria-antigua-ejemplo/');
  await expect(page.locator('[data-sello-publico]')).toContainText('más de seis meses');
  await expect(page.getByText('Abierto las 24 horas')).toBeVisible();
});

test('una ficha reclamada ya no existe como dato público', async ({ page }) => {
  const r = await page.goto('lugares/agro-reclamada-ejemplo/');
  expect(r?.status()).toBe(404);
});

test('el pie da crédito a OpenStreetMap y comparte la base con la misma licencia', async ({ page, request }) => {
  await page.goto('');
  await expect(page.locator('[data-credito-osm]')).toContainText('licencia ODbL');
  const datos = await (await request.get('datos/lugares-osm.json')).json();
  expect(datos.licencia).toContain('ODbL');
  expect(datos.lugares.length).toBe(5);
  expect(JSON.stringify(datos)).not.toMatch(/telefono|whatsapp|correo/i);
});

test('producción: lugares reales de OpenStreetMap, marcados sin verificar, y el precio sin revisar oculto', async ({ page, request }) => {
  await page.goto(`${PRODUCCION}?q=${encodeURIComponent('¿Dónde compro buen maíz?')}`);
  const posibles = page.locator('[data-posibles]');
  await expect(posibles).toBeVisible();
  await expect(posibles).toContainText('No sabemos si lo tienen hoy');
  await expect(posibles).toContainText('Dato público sin verificar');
  await expect(page.locator('[data-necesidades] .oferta')).toHaveCount(0);
  await expect(page.locator('[data-precio-oficial]')).toHaveCount(0);
  const datos = await (await request.get(`${PRODUCCION}datos/lugares-osm.json`)).json();
  expect(datos.lugares.length).toBeGreaterThan(300);
  expect(JSON.stringify(datos)).not.toMatch(/\+507|telefono|whatsapp|correo/i);
});

test('producción: los atajos de materiales llevan a ferreterías que podrían tenerlos', async ({ page }) => {
  await page.goto(PRODUCCION);
  await page.locator('[data-atajos]').getByRole('link', { name: 'Cemento' }).click();
  await expect(page).toHaveURL(/\?q=cemento$/);
  await expect(page.locator('[data-necesidades] .necesidad').first()).toHaveAttribute('data-producto', 'cemento');
  const posibles = page.locator('[data-posibles]');
  await expect(posibles).toBeVisible();
  await expect(posibles.locator('li').first()).toContainText(/Ferreter|materiales|Do It/i);
});
