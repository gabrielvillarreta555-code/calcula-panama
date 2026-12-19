import { test } from '@playwright/test';
import { fijarHoy, PAGINAS, PRODUCCION } from './ayuda';

// Capturas reales de la compilación de prueba (y de la portada de producción vacía), en escritorio y móvil.
test.beforeEach(async ({ page }) => fijarHoy(page));

PAGINAS.forEach((p, i) => {
  test(`captura ${p.nombre}`, async ({ page }, info) => {
    await page.goto(p.ruta);
    await page.waitForLoadState('networkidle');
    const n = String(i + 1).padStart(2, '0');
    await page.screenshot({ path: `test-results/capturas/${info.project.name}/${n}-${p.nombre}.png`, fullPage: true });
  });
});

test('captura producción vacía', async ({ page }, info) => {
  await page.goto(PRODUCCION);
  await page.screenshot({ path: `test-results/capturas/${info.project.name}/16-produccion-vacia.png`, fullPage: true });
});

test('captura búsqueda sin resultados', async ({ page }, info) => {
  await page.goto('?q=pan%20de%20molde&sector=pajonal');
  await page.screenshot({ path: `test-results/capturas/${info.project.name}/17-sin-resultados.png`, fullPage: true });
});
