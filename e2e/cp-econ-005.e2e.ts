import {test,expect} from '@playwright/test';
test('festival: artículo móvil, fuentes y escenario',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/economia/festival-sombrero-pintao-la-pintada/');
 await expect(page.locator('h1')).toHaveCount(1);
 await expect(page.locator('.econ-photo img')).toBeVisible();
 await expect.poll(()=>page.locator('.econ-photo img').evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
 await expect(page.locator('.econ-method')).toContainText('5-12-2026');
 await expect(page.locator('[data-festival-simulator]')).toBeVisible();
 await page.locator('[data-festival-form] button').click();
 await expect(page.locator('[data-festival-output]')).toContainText('B/.24,000.00');
 await expect(page.locator('[data-festival-output]')).toContainText('B/.5,000.00');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
