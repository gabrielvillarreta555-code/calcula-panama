import { test, expect } from '@playwright/test';
import { writeFileSync, mkdirSync } from 'node:fs';

// Presupuesto de rendimiento medido en el navegador (servidor local, sin compresión ni caché).
// Sin reloj simulado: el reloj fijo de Playwright detiene los temporizadores que usa la medición.
const PAGINAS = [
  { nombre: 'inicio', ruta: '' },
  { nombre: 'ficha', ruta: 'negocios/panaderia-la-espiga-ejemplo/' },
  { nombre: 'categoria', ruta: 'categorias/ferreterias-y-construccion/' }
];
const medidas: Record<string, unknown> = {};

for (const p of PAGINAS) {
  test(`presupuesto de rendimiento: ${p.nombre}`, async ({ page }, info) => {
    const externas: string[] = [];
    page.on('request', r => { if (!r.url().startsWith('http://127.0.0.1')) externas.push(r.url()); });
    await page.goto(p.ruta, { waitUntil: 'load' });
    await page.waitForTimeout(500);
    const m = await page.evaluate(() => new Promise<Record<string, number>>(listo => {
      let lcp = 0; let cls = 0;
      new PerformanceObserver(l => { for (const e of l.getEntries()) lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(l => { for (const e of l.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) if (!e.hadRecentInput) cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => {
        const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const recursos = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
        const bytes = (f: (r: PerformanceResourceTiming) => boolean) => recursos.filter(f).reduce((a, r) => a + r.decodedBodySize, 0);
        listo({
          htmlKB: nav.decodedBodySize / 1024,
          cssKB: bytes(r => r.name.endsWith('.css')) / 1024,
          jsKB: bytes(r => r.name.endsWith('.js')) / 1024,
          totalKB: (nav.decodedBodySize + bytes(() => true)) / 1024,
          peticiones: recursos.length + 1,
          domListoMs: nav.domContentLoadedEventEnd,
          cargaMs: nav.loadEventEnd,
          lcpMs: lcp,
          cls
        });
      }, 300);
    }));
    medidas[`${info.project.name}/${p.nombre}`] = m;
    console.log(`RENDIMIENTO ${info.project.name}/${p.nombre} ${JSON.stringify(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, Math.round(v * 100) / 100])))}`);
    expect(externas, 'sin peticiones a terceros (ni fuentes, ni analítica, ni anuncios)').toEqual([]);
    expect(m.totalKB).toBeLessThan(200);
    expect(m.jsKB).toBeLessThan(25);
    expect(m.peticiones).toBeLessThanOrEqual(6);
    expect(m.lcpMs).toBeLessThan(2500);
    expect(m.cls).toBeLessThan(0.1);
  });
}

test.afterAll(async ({}, info) => {
  mkdirSync('test-results', { recursive: true });
  writeFileSync(`test-results/rendimiento-${info.project.name}.json`, JSON.stringify(medidas, null, 2));
});
