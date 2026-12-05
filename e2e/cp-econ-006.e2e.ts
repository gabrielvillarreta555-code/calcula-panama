import {test,expect} from '@playwright/test';
test('CP-ECON-006 selector provincial y simulador agrícola móvil',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/economia/pib-provincias-panama/');
 await page.locator('[data-province-selector] select').selectOption('Coclé');
 await expect(page.locator('[data-province-output]')).toContainText('2,577.7');
 await expect(page.locator('[data-chart][data-rendered]')).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.goto('/economia/agricultura-productiva-cocle/');
 await page.locator('[data-agro-form] button').click();
 await expect(page.locator('[data-agro-output]')).toContainText('B/.380.34');
 await page.locator('[data-agro-form] [name="yield"]').fill('90');
 await page.locator('[data-agro-form] button').click();
 await expect(page.locator('[data-agro-output]')).toContainText('B/.-24.66');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
