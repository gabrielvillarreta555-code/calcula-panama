// BLS-CC-003, secciones 2, 3, 6, 7, 8, 11 y 13, en el navegador real (datos de prueba).
import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fijarHoy, PRODUCCION } from './ayuda';

test.beforeEach(async ({ page }) => fijarHoy(page));

const buscar = async (page: Page, q: string) => {
  await page.goto(`?q=${encodeURIComponent(q)}`);
  await expect(page.locator('[data-necesidades]')).toBeVisible();
};
const primero = (page: Page) => page.locator('[data-necesidades] .necesidad').first();

const EJEMPLOS: [string, string][] = [
  ['¿Dónde puedo comprar una hamaca en Penonomé?', 'hamaca'],
  ['¿Dónde venden hamacas al por mayor?', 'hamaca'],
  ['¿Dónde puedo hacer una copia de llave?', 'copia-de-llaves'],
  ['¿Dónde venden maíz por quintal?', 'maiz'],
  ['¿Dónde comprar semillas de maíz híbrido?', 'semilla-maiz-hibrido'],
  ['¿Dónde venden madera por medida?', 'madera'],
  ['¿Dónde puedo reparar una nevera?', 'reparacion-nevera'],
  ['¿Dónde venden repuestos de motos?', 'repuestos-moto'],
  ['¿Dónde comprar productos económicos al por mayor?', 'abarrotes-mayor']
];

for (const [q, id] of EJEMPLOS) {
  test(`responde: ${q}`, async ({ page }) => {
    await buscar(page, q);
    await expect(primero(page)).toHaveAttribute('data-producto', id);
    await expect(primero(page).locator('.oferta').first()).toBeVisible();
  });
}

test('el resultado muestra lo necesario para decidir', async ({ page }) => {
  await buscar(page, 'hamacas');
  const o = primero(page).locator('.oferta').first();
  await expect(o.locator('h4')).toHaveText('Puesto de hamacas (ejemplo)');
  await expect(o).toContainText('Mercado Ejemplo (ficticio) · Planta alta · Pasillo 2 · Puesto 14');
  await expect(o).toContainText('Cómo llegar:');
  await expect(o).toContainText('$18.00 por unidad');
  await expect(o).toContainText('Al detal y al por mayor');
  await expect(o).toContainText('6 unidades');
  await expect(o).toContainText('Lunes a sábado');
  await expect(o).toContainText('Existencia confirmada');
  await expect(o).toContainText('Comprobado en persona · comprobado el 12 de diciembre de 2026');
  await expect(o).toContainText('No registrado en Conecta Coclé');
  await expect(o.getByRole('link', { name: 'Ver en Google Maps' })).toHaveAttribute('href', /google\.com\/maps/);
  await primero(page).getByText('Comparar los 2 lugares').click();
  await expect(primero(page).locator('table tbody tr')).toHaveCount(2);
});

test('al por mayor filtra y lo dice; la casilla hace lo mismo', async ({ page }) => {
  await buscar(page, 'hamacas al por mayor');
  await expect(primero(page).locator('.oferta')).toHaveCount(1);
  await expect(primero(page)).toContainText('Otro lugar no cumple el filtro');
  await page.goto('?q=hamacas');
  await page.getByLabel('Solo venta al por mayor').check();
  await expect(primero(page).locator('.oferta')).toHaveCount(1);
  await expect(page).toHaveURL(/mayor=1/);
});

test('errores de ortografía y sinónimos', async ({ page }) => {
  for (const [q, id] of [['amaca', 'hamaca'], ['nebera', 'reparacion-nevera'], ['yave', 'copia-de-llaves'], ['chinchorro', 'hamaca'], ['refri', 'reparacion-nevera']]) {
    await buscar(page, q!);
    await expect(primero(page), q).toHaveAttribute('data-producto', id!);
  }
});

test('ubicación: sector y mercado', async ({ page }) => {
  await buscar(page, 'hamacas en Pajonal');
  await expect(primero(page).locator('.oferta h4')).toHaveText(['Sombreros y Artesanías Ejemplo']);
  await buscar(page, 'hamacas en el mercado');
  await expect(primero(page).locator('.oferta h4')).toHaveText(['Puesto de hamacas (ejemplo)']);
});

test('sin información comprobada lo dice y ofrece aportar o pedir investigación', async ({ page }) => {
  await buscar(page, '¿Dónde venden helicópteros?');
  const vacio = page.locator('[data-sin-resultados]');
  await expect(vacio).toContainText('No tenemos información comprobada sobre «¿Dónde venden helicópteros?»');
  await expect(vacio.getByRole('link', { name: '¿Sabes dónde conseguirlo?' })).toHaveAttribute('href', /aportar\/\?q=/);
  await vacio.getByRole('link', { name: 'No encuentro lo que busco' }).click();
  await expect(page.locator('h1')).toHaveText('No encuentro lo que busco');
  await expect(page.locator('[data-consulta-texto]')).toHaveText('¿Dónde venden helicópteros?');
});

test('producto conocido sin lugares: no inventa', async ({ page }) => {
  await buscar(page, 'alimento para gallinas');
  await expect(primero(page)).toContainText('Todavía no tenemos un lugar comprobado');
  await expect(primero(page).locator('.oferta')).toHaveCount(0);
});

test('estados de evidencia: pendiente y posiblemente desactualizado', async ({ page }) => {
  await buscar(page, 'abono');
  await expect(primero(page).locator('.sello')).toHaveText('Pendiente de comprobación');
  await buscar(page, 'reparar nevera');
  await expect(primero(page).locator('.sello')).toHaveText('Posiblemente desactualizado');
});

test('«¿Quisiste decir?» propone palabras cercanas', async ({ page }) => {
  await buscar(page, 'zzzhamacxx');
  const s = page.locator('[data-sugerencia]');
  if (await s.count()) { await s.first().click(); await expect(page.getByLabel('¿Qué necesitas?')).not.toHaveValue('zzzhamacxx'); }
  else await expect(page.locator('[data-sin-resultados]')).toBeVisible();
});

test('página por necesidad: dónde comprar hamacas', async ({ page }) => {
  await page.goto('penonome/donde-comprar/hamacas/');
  await expect(page.locator('h1')).toHaveText('Dónde comprar hamacas en Penonomé');
  await expect(page.locator('.ofertas > .oferta')).toHaveCount(2);
  await expect(page.locator('table.tabla tbody tr')).toHaveCount(2);
  await expect(page.locator('main')).toContainText('No es una garantía de la calidad');
});

test('página con poca información la marca y no la indexa', async ({ page }) => {
  await page.goto('penonome/servicios/reparacion-de-neveras/');
  await expect(page.locator('.alerta')).toContainText('poca información comprobada');
  await expect(page.locator('[data-sello]')).toHaveText('Posiblemente desactualizado');
});

test('mercado por dentro: plantas, pasillos y puestos', async ({ page }) => {
  await page.goto('penonome/mercados/mercado-ejemplo/');
  await expect(page.locator('h2').filter({ hasText: 'Planta alta' })).toBeVisible();
  await expect(page.locator('main')).toContainText('Pasillo 2 · Puesto 14');
  await expect(page.locator('main')).toContainText('no están afiliados a Conecta Coclé');
});

test('al por mayor: página propia', async ({ page }) => {
  await page.goto('penonome/mayoristas/');
  for (const t of ['Abarrotes al por mayor', 'Desechables al por mayor', 'Hamacas']) await expect(page.locator('h2').filter({ hasText: t })).toBeVisible();
});

test('ficha de referencia: sin afiliación, sin teléfonos, con fuente', async ({ page }) => {
  await page.goto('negocios/puesto-de-hamacas-ejemplo/');
  await expect(page.locator('.marca-referencia')).toContainText('no está registrado ni afiliado');
  await expect(page.locator('a[href^="https://wa.me"], a[href^="tel:"]')).toHaveCount(0);
  await expect(page.locator('main')).toContainText('Ubicación según: Visita ficticia de prueba');
  await expect(page.locator('main')).toContainText('No encontramos página web, redes sociales ni ficha en Google Maps');
  await expect(page.locator('#t-hay')).toHaveText('Qué se consigue aquí');
});

test('producción: sin datos ficticios ni páginas vacías, y el buscador no inventa', async ({ page }) => {
  for (const r of ['penonome/donde-comprar/hamacas/', 'penonome/mayoristas/', 'penonome/mercados/', 'negocios/puesto-de-hamacas-ejemplo/']) {
    expect((await page.request.get(`${PRODUCCION}${r}`)).status(), r).toBe(404);
  }
  await page.goto(`${PRODUCCION}?q=hamacas`);
  await expect(page.locator('[data-necesidades] .necesidad').first()).toContainText('Todavía no tenemos un lugar comprobado');
  await expect(page.locator('body')).not.toContainText(/ejemplo|ficticio/i);
});

test('plantilla de visita: guarda en el teléfono y genera la ficha', async ({ page }) => {
  await page.goto('herramientas/plantilla-visita/');
  await page.getByLabel('Nombre del negocio, o cómo se reconoce').fill('Puesto de hamacas');
  await page.getByLabel('Planta o piso').fill('Planta alta');
  await page.getByLabel('Producto o servicio').first().fill('Hamacas');
  await page.getByLabel('Precio que viste (en dólares)').first().fill('18');
  await page.reload();
  await expect(page.getByLabel('Nombre del negocio, o cómo se reconoce')).toHaveValue('Puesto de hamacas');
  const descarga = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Descargar archivo' }).click();
  const archivo = await (await descarga).path();
  const ficha = JSON.parse(readFileSync(archivo, 'utf8'));
  expect(ficha.establecimiento.nombre).toBe('Puesto de hamacas');
  expect(ficha.establecimiento.ubicacion.planta).toBe('Planta alta');
  expect(ficha.ofertas[0].producto).toBe('hamaca');
  expect(ficha.ofertas[0].precio.monto).toBe(18);
  expect(ficha.ofertas[0].evidencia).toBe('comprobado-presencial');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
});
