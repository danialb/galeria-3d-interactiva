import { defineConfig, devices } from '@playwright/test';

/**
 * Pruebas en Chrome de verdad (docs/PRUEBAS.md, nivel 3).
 *
 * - Usa el Chrome del sistema: no se descargan navegadores (el disco va
 *   justo). Se puede cambiar con `E2E_CHROME=/ruta/al/chrome`.
 * - Sirve lo ya construido (`yarn build`) en el puerto 4180, para no chocar
 *   con la vista previa del usuario (4173) ni con el portfolio (3000).
 * - Sin tarjeta gráfica, Chrome dibuja WebGL por software (SwiftShader):
 *   sirve para ver que funciona, no para medir fotogramas.
 */
const PUERTO = Number(process.env.E2E_PORT ?? 4180);
const CHROME = process.env.E2E_CHROME ?? '/usr/bin/google-chrome';
const WEBGL_POR_SOFTWARE = [
  '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist',
];

export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  workers: 2,
  timeout: 60_000,
  expect: { timeout: 20_000 },
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PUERTO}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // La galería elige el idioma del navegador: las pruebas van en español
    // y la de idiomas pide el inglés con ?lang=en.
    locale: 'es-ES',
  },
  projects: [
    {
      name: 'escritorio',
      testIgnore: /tactil/,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: { executablePath: CHROME, args: WEBGL_POR_SOFTWARE },
      },
    },
    {
      // Móvil simulado (Pixel 7 de Playwright) para los controles táctiles.
      name: 'movil',
      testMatch: /tactil/,
      use: {
        ...devices['Pixel 7'],
        launchOptions: { executablePath: CHROME, args: WEBGL_POR_SOFTWARE },
      },
    },
  ],
  webServer: {
    command: `yarn preview --port ${PUERTO} --strictPort`,
    url: `http://localhost:${PUERTO}`,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
