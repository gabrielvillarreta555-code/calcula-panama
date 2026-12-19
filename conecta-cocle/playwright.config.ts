import { defineConfig, devices } from '@playwright/test';

// Las pruebas de navegador usan dos compilaciones:
// - dist-prueba (DATOS=prueba): 12 negocios ficticios, puerto 4400.
// - dist-produccion (sin datos todavía): puerto 4401, para comprobar el estado vacío y la indexación.
// Compílalas antes con: npm run build:todo
export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  outputDir: './test-results/salida',
  reporter: [['list'], ['json', { outputFile: 'test-results/resultados.json' }], ['html', { outputFolder: 'playwright-report', open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:4400/conecta-cocle/', locale: 'es-PA', timezoneId: 'America/Panama' },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 900 } } },
    { name: 'movil', use: { ...devices['Pixel 7'] } }
  ],
  webServer: [
    { command: 'node scripts/servidor.mjs dist-prueba 4400', url: 'http://127.0.0.1:4400/conecta-cocle/', reuseExistingServer: !process.env.CI },
    { command: 'node scripts/servidor.mjs dist-produccion 4401', url: 'http://127.0.0.1:4401/conecta-cocle/', reuseExistingServer: !process.env.CI }
  ]
});
