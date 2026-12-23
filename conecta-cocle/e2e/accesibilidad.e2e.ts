import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fijarHoy, PAGINAS, PRODUCCION } from './ayuda';

const resumen: Record<string, number> = {};

test.beforeEach(async ({ page }) => fijarHoy(page));

for (const p of PAGINAS) {
  test(`axe WCAG 2.2 AA: ${p.nombre}`, async ({ page }, info) => {
    await page.goto(p.ruta);
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    resumen[`${info.project.name}/${p.nombre}`] = r.violations.length;
    expect(r.violations.map(v => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
  });
}

test('axe WCAG 2.2 AA: portada de producción vacía', async ({ page }) => {
  await page.goto(PRODUCCION);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(r.violations.map(v => `${v.id}: ${v.help}`)).toEqual([]);
});

test('teclado: el enlace para saltar al contenido es lo primero', async ({ page, isMobile }) => {
  test.skip(isMobile, 'solo escritorio');
  await page.goto('');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveText('Saltar al contenido');
  await page.keyboard.press('Enter');
  await expect(page.locator(':focus')).toHaveAttribute('id', 'contenido');
});

test.afterAll(async ({}, info) => {
  mkdirSync('test-results', { recursive: true });
  writeFileSync(`test-results/axe-${info.project.name}.json`, JSON.stringify(resumen, null, 2));
});
