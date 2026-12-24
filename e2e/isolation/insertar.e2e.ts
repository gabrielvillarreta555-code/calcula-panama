import { test, expect } from '@playwright/test';

// Prototipo de calculadora insertable (BLS-CP-GROWTH-002): una web ajena la muestra en un iframe.
const APP = 'http://app.calculapanama.localhost:4332';
const MAIN = 'http://calculapanama.localhost:4331';
const HOST = 'http://evil.localhost:4333';

test('insertable: calcula dentro de otra web, sin leer ni guardar datos y con atribución visible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const external: string[] = [];
  page.on('request', r => { const o = new URL(r.url()).origin; if (![APP, HOST].includes(o)) external.push(r.url()); });
  await page.goto(`${HOST}/insertar.html`);
  const frame = page.frameLocator('#cp-itbms');
  await frame.getByLabel('Importe (B/.)').fill('100');
  await frame.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(frame.locator('[data-result]')).toContainText('Total con ITBMS: B/.107.00');
  await frame.getByLabel('Tarifa').selectOption('10');
  await frame.getByLabel('Importe (B/.)').fill('120');
  await frame.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(frame.locator('[data-result]')).toContainText('B/.132.00');
  // Atribución visible dentro del marco, que abre Calcula Panamá en otra pestaña.
  const credit = frame.getByRole('link', { name: 'Calcula Panamá' });
  await expect(credit).toBeVisible();
  await expect(credit).toHaveAttribute('href', `${MAIN}/impuestos/itbms/`);
  await expect(credit).toHaveAttribute('target', '_blank');
  // La web anfitriona no puede leer el contenido del marco (origen distinto).
  expect(await page.evaluate(() => { try { return (document.getElementById('cp-itbms') as HTMLIFrameElement).contentDocument === null; } catch { return true; } })).toBe(true);
  // Nada se guarda: tras calcular, el marco no escribió en su almacenamiento ni en cookies.
  const inner = page.frames().find(f => f.url().startsWith(`${APP}/insertar/itbms/`))!;
  expect(await inner.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length, cookie: document.cookie }))).toEqual({ local: 0, session: 0, cookie: '' });
  expect(await inner.evaluate(() => document.querySelectorAll('script[src]:not([src^="/"])').length)).toBe(0);
  expect(external).toEqual([]);
});

test('insertable: la página es noindex, con CSP estricta y sin publicidad', async ({ page }) => {
  await page.goto(`${APP}/insertar/itbms/`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content', /connect-src 'none'/);
  expect(await page.content()).not.toMatch(/adsbygoogle|googlesyndication|googletagmanager/);
});

test('insertables: la página de documentación muestra el código y una demostración que funciona', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${APP}/insertar/`);
  await expect(page.locator('[data-snippet="itbms"]')).toContainText(`${APP}/insertar/itbms/`);
  await expect(page.locator('[data-snippet="itbms"]')).toContainText('Calcula Panamá</a>');
  const demo = page.frameLocator('[data-demo="itbms"]');
  await demo.getByLabel('Importe (B/.)').fill('100');
  await demo.getByRole('button', { name: 'Calcular', exact: true }).click();
  await expect(demo.locator('[data-result]')).toContainText('B/.107.00');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
