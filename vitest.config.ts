import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

/**
 * Pruebas con Vitest (docs/PRUEBAS.md). La lógica no necesita navegador; los
 * componentes usan happy-dom, un navegador simulado (G9).
 */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/pruebas/preparar.ts'],
    coverage: {
      provider: 'v8',
      include: ['src/logica/**/*.ts'],
      exclude: ['src/**/*.test.ts'],
      thresholds: { lines: 90 },
    },
  },
});
