import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const slugs = ['presupuesto-escolar','costo-carrera-universitaria','ferias-cocle-productores'];
for (const slug of slugs) {
  test(`CP-ECON-004 ${slug}: lectura, fuente y fotografía reales`, async ({ page }) => {
    await page.setViewportSize({width:390,height:844});
    await page.goto(`/economia/${slug}/`);
    await expect(page.locator('.econ-photo img')).toBeVisible();
    await expect.poll(() => page.locator('.econ-photo img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator('[data-chart][data-rendered]')).toHaveCount(2);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.econ-method')).toContainText('4-12-2026');
    await page.locator('details summary').first().click();
    await expect(page.locator('details table').first()).toBeVisible();
    const schema = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(schema.join('')).toContain('2026-12-04');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    mkdirSync('docs/cp-econ-004/capturas',{recursive:true});
    await page.screenshot({path:`docs/cp-econ-004/capturas/${slug}-movil.png`,fullPage:true});
    await page.setViewportSize({width:1440,height:1000});
    await page.screenshot({path:`docs/cp-econ-004/capturas/${slug}-escritorio.png`,fullPage:true});
  });
}
test('CP-ECON-004: simulador de equilibrio y validación de entradas',async({page}) => {
  await page.goto('/economia/ferias-cocle-productores/');
  const form=page.locator('[data-fair-form]');
  await form.getByRole('button').click();
  await expect(page.locator('[data-fair-output]')).toContainText('100 unidades');
  await form.locator('[name="units"]').fill('80');
  await form.getByRole('button').click();
  await expect(page.locator('[data-fair-output]')).toContainText('B/.-60.00');
  await form.locator('[name="price"]').fill('2');
  await form.getByRole('button').click();
  await expect(page.locator('[data-fair-output]')).toContainText('El margen no permite');
  await form.locator('[name="units"]').fill('-1');
  expect(await form.evaluate((f:HTMLFormElement)=>f.checkValidity())).toBe(false);
});
test('CP-ECON-004: texto y tablas disponibles sin JavaScript',async({browser})=>{
  const context=await browser.newContext({javaScriptEnabled:false});
  const page=await context.newPage();
  for(const slug of slugs){
    await page.goto(`http://127.0.0.1:4329/economia/${slug}/`);
    await expect(page.locator('h1')).toBeVisible();
    await page.locator('details summary').first().click();
    await expect(page.locator('details table').first()).toBeVisible();
    await expect(page.locator('.econ-method')).toContainText('INEC');
  }
  await context.close();
});
