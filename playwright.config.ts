import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e', testMatch: '**/*.e2e.ts', testIgnore: ['**/isolation/**', '**/production/**'],
  use: { baseURL: 'http://127.0.0.1:4329', browserName: 'chromium', launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {} },
  // Astro 7 inicia preview como proceso de fondo en CI; seguir su log mantiene
  // vivo el proceso que Playwright supervisa mientras prueba la compilación real.
  // CP-ADS-005: Mi Quincena vive en la app (app.calculapanama.com); se prueba sobre su compilación en el puerto 4330.
  webServer: [
    { command: 'npm run preview -- --host 127.0.0.1 --port 4329 && npm run preview -- logs --follow', url: 'http://127.0.0.1:4329', reuseExistingServer: !process.env.CI, timeout: 30000 },
    { command: 'npm run build:app && node scripts/static-server.mjs dist-app:4330', url: 'http://127.0.0.1:4330/quincena/', reuseExistingServer: !process.env.CI, timeout: 120000 }
  ],
});
