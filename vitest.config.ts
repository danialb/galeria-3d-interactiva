import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

/**
 * Pruebas con Vitest (docs/PRUEBAS.md). La lógica no necesita navegador; los
 * componentes usan happy-dom, un navegador simulado (G9).
 */
export default defineConfig({
  plugins: [react()],
  // Las librerías de Fiber publican módulos ES en `module`: se prefieren a
  // los de `require` para cargar un solo Three.js, el de módulos ES.
  resolve: { mainFields: ['module', 'main'] },
  environments: {
    ssr: { resolve: { mainFields: ['module', 'main'] } },
  },
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['src/pruebas/preparar.ts'],
    // Vite procesa las librerías de Fiber (en vez de pasarlas a Node), para
    // que lean el campo `module` de arriba.
    server: { deps: { inline: [/@react-three/] } },
    coverage: {
      provider: 'v8',
      // `yarn test` mide la cobertura y falla si baja del mínimo.
      reporter: ['text-summary'],
      include: ['src/logica/**/*.ts'],
      exclude: ['src/**/*.test.ts'],
      thresholds: { lines: 90 },
    },
  },
});
