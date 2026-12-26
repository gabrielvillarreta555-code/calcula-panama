import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Conecta Agro (BLS-CC-AGRO-001): prototipo en un solo archivo con datos ficticios. No es parte del sitio:
// se abre desde el disco. El paso de CI «Conecta Agro» lo arma antes con agro/scripts/armar-prototipo.mjs.
const ARCHIVO = new URL('../agro/prototipo/conecta-agro-prototipo.html', import.meta.url).href;

test.describe('Conecta Agro · prototipo', () => {
  test('abre sin errores, sin pedir nada a internet y con el aviso de datos ficticios', async ({ page }, info) => {
    const errores: string[] = [];
    const pedidos: string[] = [];
    page.on('pageerror', e => errores.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    page.on('request', r => { if (!r.url().startsWith('file:')) pedidos.push(r.url()); });
    await page.goto(ARCHIVO);
    await expect(page.getByText('Prototipo con datos ficticios.')).toBeVisible();
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/1-portada.png`, fullPage: true });
    expect(errores).toEqual([]);
    expect(pedidos).toEqual([]);
  });

  test('comprar: buscar maíz nuevo muestra la oferta de Toabré y el mensaje de WhatsApp', async ({ page }, info) => {
    await page.goto(ARCHIVO);
    await page.getByRole('button', { name: /Quiero comprar/ }).click();
    await page.getByLabel('¿Qué buscas o qué tienes?').fill('busco maíz nuevo en Penonomé');
    await page.getByRole('button', { name: 'Buscar', exact: true }).click();
    await expect(page.locator('#entendi')).toContainText('maíz nuevo');
    const tarjetas = page.locator('#lista .tarjeta');
    await expect(tarjetas).toHaveCount(1);
    await expect(tarjetas.first()).toContainText('Toabré, Penonomé');
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/2-busqueda-maiz-nuevo.png`, fullPage: true });
    await tarjetas.first().getByRole('button', { name: 'Escribir por WhatsApp' }).click();
    await expect(page.locator('#mensaje-texto')).toContainText('Ref. OF-001');
    await expect(page.locator('#mensaje-numero')).toContainText('no existe');
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/3-mensaje-whatsapp.png` });
  });

  test('vender: «tengo yuca» lleva a lo que se busca', async ({ page }, info) => {
    await page.goto(ARCHIVO);
    await page.getByRole('button', { name: /Quiero vender/ }).click();
    await page.getByLabel('¿Qué buscas o qué tienes?').fill('tengo yuca');
    await page.getByRole('button', { name: 'Buscar', exact: true }).click();
    await expect(page.getByRole('tab', { name: /Se busca/ })).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#lista .tarjeta').first()).toContainText('Fonda');
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/4-se-busca-yuca.png`, fullPage: true });
  });

  test('transporte, directorio y caducidad simulada', async ({ page }, info) => {
    await page.goto(ARCHIVO);
    await page.getByRole('button', { name: /Busco transporte/ }).click();
    await expect(page.locator('#lista .tarjeta')).toHaveCount(2);
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/5-transporte.png`, fullPage: true });
    await page.getByLabel('¿Qué buscas o qué tienes?').fill('');
    await page.getByRole('tab', { name: /Productores/ }).click();
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/6-directorio.png`, fullPage: true });
    await page.getByRole('tab', { name: /Disponible/ }).click();
    const antes = Number(await page.locator('#cuenta-ofertas').textContent());
    await page.locator('summary').click();
    await page.locator('#dias').evaluate((e: HTMLInputElement) => { e.value = '10'; e.dispatchEvent(new Event('input', { bubbles: true })); });
    const despues = Number(await page.locator('#cuenta-ofertas').textContent());
    expect(despues).toBeLessThan(antes);
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/7-diez-dias-despues.png`, fullPage: true });
  });

  test('registro asistido: arma el mensaje con AUTORIZO y avisa si la unidad no sirve', async ({ page }, info) => {
    await page.goto(ARCHIVO);
    await page.getByRole('button', { name: /Te ayudo a publicar/ }).click();
    await page.getByLabel('2. ¿Qué producto?').selectOption('otoe');
    await page.getByLabel('3. ¿Cuánto?').fill('5');
    await page.getByLabel('4. Distrito').selectOption('La Pintada');
    await page.getByLabel('Corregimiento').fill('El Harino');
    await page.getByLabel('Se recoge en la finca').check();
    await page.getByRole('button', { name: 'Preparar mensaje' }).click();
    await expect(page.locator('#reg-texto')).toContainText('CONECTA-AGRO-1');
    await expect(page.locator('#reg-texto')).toContainText('AUTORIZO');
    await page.screenshot({ path: `test-results/capturas-agro/${info.project.name}/8-registro-asistido.png`, fullPage: true });
  });

  test('accesibilidad sin fallas graves', async ({ page }) => {
    await page.goto(ARCHIVO);
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.filter(v => ['serious', 'critical'].includes(v.impact ?? '')).map(v => v.id)).toEqual([]);
    await page.getByRole('button', { name: /Quiero comprar/ }).click();
    const r2 = await new AxeBuilder({ page }).analyze();
    expect(r2.violations.filter(v => ['serious', 'critical'].includes(v.impact ?? '')).map(v => v.id)).toEqual([]);
  });
});
