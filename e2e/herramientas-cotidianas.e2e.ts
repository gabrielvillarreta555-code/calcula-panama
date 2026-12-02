import { test, expect } from '@playwright/test';
const calculate = (page: import('@playwright/test').Page) => page.getByRole('button', { name: 'Calcular', exact: true }).click();

test('ITBMS: agrega, separa, usa tarifas especiales y no hace peticiones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/impuestos/itbms/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await page.getByLabel('Importe (B/.)').fill('100'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Total con ITBMS: B/.107.00');
  await page.getByLabel('¿El importe incluye ITBMS?').selectOption('remove');
  await expect(page.locator('[data-result]')).toBeEmpty();
  await page.getByLabel('Importe (B/.)').fill('53,50'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Precio sin ITBMS: B/.50.00');
  await expect(page.locator('[data-result]')).toContainText('ITBMS (7%): B/.3.50');
  await page.getByLabel('¿El importe incluye ITBMS?').selectOption('add');
  await page.getByLabel('Tarifa').selectOption('10'); await page.getByLabel('Importe (B/.)').fill('120'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('B/.132.00');
  await expect(page.locator('[data-details] table')).toContainText('ITBMS 10%');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByLabel('Importe (B/.)').fill('1.005'); await calculate(page);
  await expect(page.locator('[data-error]')).toBeVisible();
  expect(requests).toEqual([]);
});

test('dividir la cuenta: propina sin ITBMS, reparto exacto y redondeo', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/compras/dividir-la-cuenta/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await page.getByLabel('Total de la factura, con ITBMS (B/.)').fill('85.60');
  await page.getByLabel('ITBMS de la factura (B/.), opcional').fill('5.60');
  await page.getByLabel('Número de personas').fill('4'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Cada persona paga: B/.23.40');
  await expect(page.locator('[data-result]')).toContainText('Propina: B/.8.00 sobre B/.80.00');
  await page.getByLabel('Redondear lo que paga cada persona').selectOption('0.25'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Cada persona paga: B/.23.50');
  await expect(page.locator('[data-result]')).toContainText('sobran B/.0.40');
  await page.getByLabel('Redondear lo que paga cada persona').selectOption('none');
  await page.getByLabel('ITBMS de la factura (B/.), opcional').fill('');
  await page.getByLabel('Total de la factura, con ITBMS (B/.)').fill('10'); await page.getByLabel('Propina (%)').fill('0');
  await page.getByLabel('Número de personas').fill('3'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('1 persona paga B/.3.34 y 2 pagan B/.3.33');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(requests).toEqual([]);
});

test('días hábiles: año 2027 completo, feriados y sin peticiones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/vida-cotidiana/dias-habiles-y-feriados/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await expect(page.locator('.tool-reading')).toContainText('martes 9 de febrero: martes de carnaval');
  await page.getByLabel('Fecha inicial').fill('2027-01-01'); await page.getByLabel('Fecha final').fill('2027-12-31'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Días hábiles: 252');
  await page.locator('[data-details] summary').click();
  await expect(page.locator('[data-details] table')).toContainText('Viernes santo');
  await page.getByLabel('Días laborables').selectOption('mon-sat'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Días hábiles: 301');
  await page.getByLabel('Fecha final').fill('2026-12-31'); await calculate(page);
  await expect(page.locator('[data-error]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(requests).toEqual([]);
});

test('tarjeta de crédito: pago fijo, pago mínimo y pago insuficiente', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/finanzas/tarjeta-de-credito/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await expect(page.getByLabel('Pago mínimo: porcentaje del saldo (%)')).toBeHidden();
  await page.getByLabel('Saldo de la tarjeta (B/.)').fill('2000'); await page.getByLabel('Tasa de interés anual (%)').fill('36');
  await page.getByLabel('Pago fijo mensual (B/.)').fill('100'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('31 meses (2 años y 7 meses)');
  await expect(page.locator('[data-result]')).toContainText('Intereses: B/.1,099.92');
  await expect(page.locator('[data-details] table').first()).toContainText('B/.200.93');
  await page.getByLabel('Cómo vas a pagar').selectOption('minimum');
  await expect(page.getByLabel('Pago fijo mensual (B/.)')).toBeHidden();
  await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('95 meses');
  await expect(page.locator('[data-result]')).toContainText('B/.103.00');
  await page.getByLabel('Cómo vas a pagar').selectOption('fixed'); await page.getByLabel('Pago fijo mensual (B/.)').fill('50'); await calculate(page);
  await expect(page.locator('[data-error]')).toContainText('no cubre los intereses');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(requests).toEqual([]);
});

test('salario mínimo: actividad, región, trabajo doméstico y tabla del decreto', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/calculadoras/salario-minimo/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await page.getByLabel('Actividad económica').selectOption('menor-gran'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Salario mínimo por hora: B/.3.02');
  await expect(page.locator('[data-result]')).toContainText('B/.628.16 al mes');
  await page.getByLabel('Región', { exact: true }).selectOption('r2'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('B/.2.48');
  await page.getByLabel('Actividad económica').selectOption('domestico');
  await expect(page.getByLabel('Horas ordinarias por semana')).toBeHidden();
  await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Salario mínimo mensual: B/.320.00');
  await page.getByLabel('Actividad económica').selectOption('zona-libre'); await calculate(page);
  await expect(page.locator('[data-error]')).toContainText('Región 2');
  await expect(page.locator('.tool-reading table')).toContainText('Tripulantes de cabina de vuelos internacionales');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(requests).toEqual([]);
});

test('calendario de quincenas 2027 y feriados de diciembre de 2026', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/guias/calendario-de-quincenas-2027/');
  await expect(page.locator('h1')).toHaveText('Calendario de quincenas 2027 en Panamá');
  await expect(page.locator('#tabla-quincenas tbody tr')).toHaveCount(24);
  await expect(page.locator('#tabla-quincenas')).toContainText('viernes 15 de enero');
  await expect(page.locator('#tabla-pagos-gobierno tbody tr')).toHaveCount(6);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto('/vida-cotidiana/dias-habiles-y-feriados/');
  await expect(page.locator('.tool-reading')).toContainText('lunes 21 de diciembre: lunes de descanso por una fiesta en domingo');
  await page.goto('/calculadoras/decimo-tercer-mes/');
  await expect(page.locator('#tercera-partida-2026')).toBeVisible();
  await expect(page.locator('main')).toContainText('martes 15 de diciembre de 2026');
});

test('guía para administrar el décimo: cifras calculadas y enlaces a las calculadoras', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/guias/como-administrar-el-decimo/');
  await expect(page.locator('h1')).toHaveText('Cómo administrar el décimo tercer mes en Panamá');
  await expect(page.locator('main')).toContainText('B/. 301.47');
  for (const href of ['/calculadoras/decimo-tercer-mes/', '/finanzas/tarjeta-de-credito/', '/finanzas/meta-de-ahorro/', '/finanzas/mi-quincena/']) await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('vivienda: hipoteca convencional sin modo preferencial, capacidad de compra y alquilar o comprar', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/vivienda/calculadora-de-hipoteca/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await page.getByLabel('Precio de la vivienda (B/.)').fill('150000'); await page.getByLabel('Abono inicial (B/.)').fill('15000');
  await page.getByLabel('Tasa de interés anual del banco (%)').fill('6.5'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Letra mensual: B/.853.29');
  await expect(page.locator('[name="preferential"]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('tramo');
  await expect(page.locator('nav.fx-crumb a[href="/vivienda/"]')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto('/vivienda/capacidad-de-compra/');
  await page.getByLabel('Ingreso neto mensual del hogar (B/.)').fill('1500'); await page.getByLabel('Otras deudas mensuales: préstamos, tarjetas, auto (B/.)').fill('150');
  await page.getByLabel('Porcentaje máximo del ingreso para todas las deudas (%)').fill('30'); await page.getByLabel('Tasa de interés anual (%)').fill('6.5');
  await page.getByLabel('Abono disponible (B/.)').fill('10000'); await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('Letra máxima sin seguros: B/.300.00');
  await expect(page.locator('[data-result]')).toContainText('B/.57,463');

  await page.goto('/vivienda/alquilar-o-comprar/');
  for (const [label, v] of [['Alquiler mensual (B/.)', '800'], ['Precio de la vivienda (B/.)', '150000'], ['Abono (B/.)', '15000'], ['Tasa de interés anual de la hipoteca (%)', '6.5']] as const) await page.getByLabel(label, { exact: true }).fill(v);
  await calculate(page);
  await expect(page.locator('[data-result]')).toContainText('de patrimonio a 10 años');
  await page.locator('[data-details] summary').click();
  await expect(page.locator('[data-details] tbody tr')).toHaveCount(10);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(requests.filter(u => new URL(u).origin !== new URL(page.url()).origin)).toEqual([]);
});

test('guía de gastos de comprar vivienda: ITBI de la Ley 546 y tramo 3', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/guias/gastos-de-comprar-vivienda/');
  await expect(page.locator('main')).toContainText('le corresponde al vendedor');
  await expect(page.locator('main table').first()).toContainText('Exenta');
  await expect(page.locator('main table').first()).toContainText('1.80%');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('sección /vivienda/: enlaza las tres calculadoras y la guía, sin tasas preferenciales', async ({ page }) => {
  for (const [w, h] of [[390, 844], [1440, 900]] as const) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/vivienda/');
    await expect(page.locator('h1')).toBeVisible();
    for (const path of ['/vivienda/calculadora-de-hipoteca/', '/vivienda/capacidad-de-compra/', '/vivienda/alquilar-o-comprar/', '/guias/gastos-de-comprar-vivienda/']) await expect(page.locator(`main a[href="${path}"]`).first()).toBeVisible();
    await expect(page.locator('main')).not.toContainText('tramo');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.locator('main a[href="/vivienda/calculadora-de-hipoteca/"]').first().click();
  await expect(page).toHaveURL(/calculadora-de-hipoteca/);
});

test('guías nuevas: renuncia y preaviso, y declaración de renta 2027', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/guias/renuncia-y-preaviso-en-panama/');
  await expect(page.locator('main')).toContainText('15 días de anticipación');
  await expect(page.locator('main table')).toContainText('Prima de antigüedad');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto('/guias/declaracion-de-renta-2027/');
  await expect(page.locator('main')).toContainText('15 de marzo de 2027');
  await expect(page.locator('main')).toContainText('15 de abril de 2027');
  await expect(page.locator('main table').nth(1)).toContainText('B/. 1,950.00');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto('/calculadoras/liquidacion-laboral/');
  await expect(page.locator('main a[href="/guias/renuncia-y-preaviso-en-panama/"]')).toBeVisible();
});

test('declaración de renta: topes legales, saldo a favor, dependientes y sin peticiones', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/impuestos/declaracion-de-renta/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  await page.getByLabel('Ingresos gravables por salario del año (B/.)').fill('30000');
  await page.getByLabel('Impuesto sobre la renta que te retuvo el empleador (B/.)').fill('2850');
  await page.getByLabel('Intereses hipotecarios de tu vivienda principal (B/.)').fill('18000');
  await calculate(page);
  const result = page.locator('[data-result]');
  await expect(result).toContainText('Saldo a tu favor: B/.2,250.00');
  await expect(result).toContainText('Impuesto causado: B/.600.00 sobre una renta neta gravable de B/.15,000.00');
  await expect(result).toContainText('Se aplicó el tope legal a: intereses hipotecarios de la vivienda principal');
  await expect(page.locator('[data-details] table')).toContainText('Hasta B/.15,000 al año');
  // Dependientes: uno sobre el tope y otro con discapacidad, sin tope.
  await page.getByLabel('Intereses hipotecarios de tu vivienda principal (B/.)').fill('0');
  await page.getByLabel('Ingresos gravables por salario del año (B/.)').fill('40000');
  await page.getByLabel('Impuesto sobre la renta que te retuvo el empleador (B/.)').fill('4350');
  const rows = page.locator('[data-rows] .tool-row');
  await rows.nth(0).getByLabel('Gastos escolares del año (B/.)').fill('5000');
  await page.getByRole('button', { name: 'Añadir dependiente' }).click();
  await rows.nth(1).getByLabel('Gastos escolares del año (B/.)').fill('6000');
  await rows.nth(1).getByLabel('¿Discapacidad que le impide asistir a un aula regular?').selectOption('yes');
  await calculate(page);
  await expect(result).toContainText('Saldo a tu favor: B/.1,440.00'); // 9,600 deducidos × 15%
  await expect(page.locator('[data-details] table')).toContainText('B/.9,600.00');
  // Sin dependientes y con impuesto a pagar.
  await page.getByRole('button', { name: 'Eliminar dependiente 2' }).click();
  await page.getByRole('button', { name: 'Eliminar dependiente 1' }).click();
  await page.getByLabel('Ingresos gravables por salario del año (B/.)').fill('15000');
  await page.getByLabel('Otros ingresos gravables, menos sus gastos (B/.)').fill('5000');
  await page.getByLabel('Impuesto sobre la renta que te retuvo el empleador (B/.)').fill('600');
  await calculate(page);
  await expect(result).toContainText('Impuesto a pagar: B/.750.00');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.getByLabel('Ingresos gravables por salario del año (B/.)').fill('0');
  await page.getByLabel('Otros ingresos gravables, menos sus gastos (B/.)').fill('0'); await calculate(page);
  await expect(page.locator('[data-error]')).toContainText('Escribe tus ingresos gravables del año.');
  expect(requests).toEqual([]);
  await expect(page.locator('main')).toContainText('Ley 37 de 2018');
  await expect(page.locator('main a[href$="/guias/declaracion-de-renta-2027/"]').first()).toBeVisible();
});

test('impuesto de inmueble: vivienda principal, otros inmuebles, exoneraciones y partidas', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/impuestos/impuesto-de-inmueble/', { waitUntil: 'networkidle' });
  const requests: string[] = []; page.on('request', r => requests.push(r.url()));
  const result = page.locator('[data-result]');
  await page.getByLabel('Valor catastral de la finca (B/.)').fill('180000'); await calculate(page);
  await expect(result).toContainText('Impuesto de inmueble anual: B/.300.00');
  await expect(result).toContainText('B/.100.00 hasta el 30 de abril; B/.100.00 hasta el 31 de agosto; B/.100.00 hasta el 31 de diciembre');
  await expect(result).toContainText('Si pagas todo hasta el último día de febrero: B/.270.00');
  await page.getByLabel('Exoneración especial de la vivienda principal').selectOption('first-home'); await calculate(page);
  await expect(result).toContainText('B/.0.00 (exento)');
  await expect(page.locator('[data-details] caption')).toContainText('Cálculo sin la exoneración');
  // Otro inmueble: la exoneración se oculta y se aplica el art. 766-A.
  await page.getByLabel('Tipo de inmueble').selectOption('general');
  await expect(page.getByLabel('Exoneración especial de la vivienda principal')).toBeHidden();
  await page.getByLabel('Valor catastral de la finca (B/.)').fill('600000'); await calculate(page);
  await expect(result).toContainText('Impuesto de inmueble anual: B/.4,320.00');
  await expect(page.locator('[data-details] tbody tr')).toHaveCount(4); // incluye el tramo exento hasta B/.30,000
  await page.getByLabel('Valor catastral de la finca (B/.)').fill('31000'); await calculate(page);
  await expect(result).toContainText('Se paga en una sola partida hasta el 31 de diciembre.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(requests).toEqual([]);
  await expect(page.locator('main')).toContainText('Ley 66 de 2017');
});

test('quincenas 2027 distingue referencias de calendarios oficiales', async ({ page }) => {
  await page.goto('/guias/calendario-de-quincenas-2027/');
  await expect(page.getByText('El 15 y el último día son fechas de referencia', { exact: false })).toBeVisible();
  await expect(page.getByRole('link', { name: 'sección de calendarios de pago del MEF' })).toHaveAttribute('href', 'https://www.mef.gob.pa/transparencia/calendario-de-pago-del-sector-publico/');
  await expect(page.getByText('el MEF aún no ha publicado el calendario de pagos del sector público para 2027', { exact: false })).toBeVisible();
  await expect(page.locator('#diciembre-2026 + ul')).toContainText('Grupo 1, viernes 11 de diciembre; Grupo 2, lunes 14 de diciembre; Grupo 3, martes 15 de diciembre');
  await expect(page.locator('#tabla-pagos-gobierno a')).toHaveAttribute('href', /mef\.gob\.pa\/.+Segundo-semestre-del-2026\.pdf$/);
  await expect(page.getByRole('link', { name: 'sección oficial de calendarios de la CSS' })).toHaveAttribute('href', 'https://www.css.gob.pa/descargas/calendarios/');
  await expect(page.getByText('fija un calendario de 2027 solo para su propio personal', { exact: false })).toBeVisible();
});

test('salario y calculadoras conectan fuentes y guías según la intención', async ({ page }) => {
  await page.goto('/calculadoras/salario-minimo/');
  await expect(page).toHaveTitle(/2026–2027/);
  await expect(page.getByText('el decreto recoge la recomendación de tasas para el período 2026 y 2027', { exact: false })).toBeVisible();
  await page.goto('/calculadoras/decimo-tercer-mes/');
  await expect(page.getByRole('link', { name: 'fechas y períodos del décimo en 2027' })).toHaveAttribute('href', '/guias/fechas-de-pago-del-decimo-tercer-mes/');
  await page.goto('/calculadoras/horas-extras/');
  await expect(page.getByRole('link', { name: 'guía de horas extras, domingos y feriados' })).toHaveAttribute('href', '/guias/horas-extras-en-panama/');
  await page.goto('/calculadoras/liquidacion-laboral/');
  await expect(page.getByRole('link', { name: 'prima de antigüedad e indemnización', exact: true })).toHaveAttribute('href', '/guias/prima-de-antiguedad-e-indemnizacion/');
});

test('décimo conserva diciembre 2026 y distingue las fechas privadas de 2027', async ({ page }) => {
  for (const path of ['/calculadoras/decimo-tercer-mes/', '/guias/fechas-de-pago-del-decimo-tercer-mes/']) {
    await page.goto(path);
    await expect(page).toHaveTitle(/2026.*2027/);
    await expect(page.getByText('15 de diciembre de 2026', { exact: false }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /fechas y períodos del décimo en 2027|calendario del MEF y la Contraloría/ }).first()).toBeVisible();
  }
  await page.goto('/calculadoras/decimo-tercer-mes/');
  await expect(page.getByText('15 de abril, el 15 de agosto y el 15 de diciembre de 2027', { exact: false })).toBeVisible();
  await expect(page.getByText('El sector público puede tener un calendario propio.', { exact: false })).toBeVisible();
});
