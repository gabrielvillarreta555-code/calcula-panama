import { test, expect } from '@playwright/test';
import { fijarHoy, PAGINAS } from './ayuda';

// Se ejecuta en los dos proyectos; en «movil» (Pixel 7, 412 px) es donde más importa.
test.beforeEach(async ({ page }) => fijarHoy(page));

for (const p of PAGINAS) {
  test(`sin desbordes horizontales ni objetivos táctiles pequeños: ${p.nombre}`, async ({ page }) => {
    await page.goto(p.ruta);
    const ancho = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, vista: window.innerWidth }));
    expect(ancho.doc, 'la página no debe desplazarse de lado').toBeLessThanOrEqual(ancho.vista);
    const pequenos = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.boton, button, input:not([type="checkbox"]), select, .nav a, .mosaico a, .guias a, .enlace-mapa, .opcion-mayor')]
        .filter(el => el.offsetParent !== null)
        .map(el => ({ t: (el.textContent || el.getAttribute('aria-label') || el.id).trim().slice(0, 40), h: el.getBoundingClientRect().height }))
        .filter(x => x.h < 44)
    );
    expect(pequenos, 'botones y campos de al menos 44 px de alto').toEqual([]);
    const casillas = await page.evaluate(() => [...document.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')]
      .filter(el => el.offsetParent !== null).map(el => el.getBoundingClientRect()).filter(r => r.width < 24 || r.height < 24).length);
    expect(casillas, 'casillas de al menos 24 × 24 px (WCAG 2.2, 2.5.8)').toBe(0);
  });
}

test('en el teléfono el buscador cabe y el teclado abre en el campo', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'solo móvil');
  await page.goto('');
  const caja = await page.getByLabel('¿Qué necesitas?').boundingBox();
  expect(caja!.width).toBeGreaterThan(300);
  await page.getByLabel('¿Qué necesitas?').tap();
  await page.keyboard.type('pan');
  await expect(page.locator('[data-resultados] > li:visible').first()).toContainText('Panadería');
});

test('en el teléfono el botón de WhatsApp ocupa todo el ancho del panel', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'solo móvil');
  await page.goto('negocios/panaderia-la-espiga-ejemplo/');
  const boton = await page.getByRole('link', { name: /Escribir por WhatsApp/ }).boundingBox();
  const vista = page.viewportSize()!;
  expect(boton!.width).toBeGreaterThan(vista.width * 0.7);
});
